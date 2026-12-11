import * as T from "./three.module.min.js";

const tau = Math.PI * 2;
const fabric = {
  world: {color:0xe6dfce, crop:[.355,.31,.29,.43], area:[1.055,1.345,.86], length:1.01},
  love: {color:0xe8e4d8, crop:[.34,.35,.32,.34], area:[1.075,1.34,.9], length:1.025},
  short: {color:0x9a9993, crop:[.315,.285,.35,.455], area:[1.04,1.38,1.03], length:.97},
  sketch: {color:0xe2d7c4, crop:[.327,.30,.34,.34], area:[1.073,1.36,.92], length:.94, hood:true},
  athletics: {color:0x50583c, crop:[.31,.275,.39,.42], area:[1.046,1.37,1.04], length:.96, hood:true, zip:true},
  oat: {color:0xd5c5ad, crop:[.585,.345,.068,.09], area:[.68,.79,.52]},
  retro: {color:0x44464b, crop:[.614,.354,.088,.33], area:[.29,.71,.51]},
};

function material(color, roughness=.85) {
  return new T.MeshStandardMaterial({color, roughness});
}

const whiteRubber = material(0xe5e4e0);
const whiteLeather = material(0xf6f5ef, .66);
const lace = material(0xe3e2dc);
const eyeWhite = material(0xf7eee3, .36);
const pupils = material(0x1b1415, .35);
const catchlight = new T.MeshBasicMaterial({color:0xffffff});
const sphere = new T.SphereGeometry(1, 28, 18);

function group(parent, x=0, y=0, z=0) {
  const object = new T.Group();
  object.position.set(x,y,z);
  parent.add(object);
  return object;
}

function ellipsoid(parent, mat, x,y,z, sx,sy,sz, rotation=0) {
  const object = new T.Mesh(sphere, mat);
  object.position.set(x,y,z);
  object.scale.set(sx,sy,sz);
  object.rotation.z = rotation;
  parent.add(object);
  return object;
}

function tube(parent, points, radius, mat, segments=24) {
  const curve = new T.CatmullRomCurve3(points.map(point=>new T.Vector3(...point)));
  const mesh = new T.Mesh(new T.TubeGeometry(curve, segments, radius, 8, false), mat);
  parent.add(mesh);
  return mesh;
}

// Horizontal elliptical rings define the actual volume of the clothes.
function loft(parent, rings, mat, from=0, until=tau, folds=0, resolution=40) {
  const positions=[], indices=[], uvs=[];
  for (let row=0; row<rings.length; row++) {
    const [y,rx,rz,cx=0,cz=0,half=0,side=1]=rings[row];
    for (let i=0; i<=resolution; i++) {
      const f=i/resolution, angle=from+(until-from)*f;
      const crease=1+folds*(Math.cos(angle*5+row*.6)+.46*Math.sin(angle*8-row*.4));
      const naturalX=cx+rx*Math.sin(angle)*crease;
      const halfX=side*rx*Math.max(0,side*Math.sin(angle));
      positions.push(T.MathUtils.lerp(naturalX,halfX,half), y, cz+rz*Math.cos(angle)*crease);
      uvs.push(f,row/(rings.length-1));
      if (row && i) {
        const a=(row-1)*(resolution+1)+i-1, b=a+resolution+1;
        indices.push(a,a+1,b,a+1,b+1,b);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh=new T.Mesh(geometry,mat);
  mesh.castShadow=true;
  parent.add(mesh);
  return mesh;
}

function ringAt(rings, height, lift=.002) {
  const index = Math.max(1, rings.findIndex(ring=>ring[0]>=height));
  const a=rings[index-1], b=rings[index], t=(height-a[0])/(b[0]-a[0]);
  return [height,...[1,2,3,4].map(j=>(a[j]??0)+((b[j]??0)-(a[j]??0))*t+(j<3?lift:0))];
}

const graphics = new Map();

function printMaterial(id) {
  if (graphics.has(id)) return graphics.get(id);
  const art=document.createElement("canvas");
  art.width=256; art.height=256;
  const context=art.getContext("2d");
  const tex=new T.CanvasTexture(art);
  tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;
  const mat=new T.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,roughness:.86});
  graphics.set(id,mat);
  const picture=new Image();
  picture.onload=()=>{
    const [x,y,w,h]=fabric[id].crop;
    context.drawImage(picture,x*picture.width,y*picture.height,w*picture.width,h*picture.height,0,0,256,256);
    const pixels=context.getImageData(0,0,256,256);
    const at=(x,y)=>(y*256+x)*4;
    const edges=[at(4,4),at(251,4),at(4,251),at(251,251)];
    const base=[0,1,2].map(ch=>edges.reduce((sum,i)=>sum+pixels.data[i+ch],0)/4);
    for(let y=0;y<256;y++) for(let x=0;x<256;x++){
      const i=at(x,y);
      const red=pixels.data[i], green=pixels.data[i+1], blue=pixels.data[i+2];
      const difference=Math.hypot(red-base[0],green-base[1],blue-base[2]);
      let ink=(difference-15)/42;
      if(id==="oat") ink=(150-(red+green+blue)/3)/35;
      if(id==="retro") ink=(red-Math.min(green,blue)-19)/39;
      const edge=Math.min(x,y,255-x,255-y);
      pixels.data[i+3]=255*Math.min(1,edge/19)*Math.max(0,Math.min(1,ink));
    }
    context.putImageData(pixels,0,0);
    tex.needsUpdate=true;
  };
  picture.src=new URL("./fabric/"+id+".webp", import.meta.url);
  return mat;
}

function print(parent,rings,id,angle=0) {
  const [low,high,sweep]=fabric[id].area;
  const rows=Array.from({length:19},(_,i)=>ringAt(rings,low+(high-low)*i/18,.004));
  loft(parent,rows,printMaterial(id),angle-sweep,angle+sweep,0,28);
}

function shoe(parent,x) {
  ellipsoid(parent,whiteRubber,x,.038,.042,.063,.034,.116);
  ellipsoid(parent,whiteLeather,x,.071,.05,.058,.043,.108);
  ellipsoid(parent,whiteLeather,x,.09,-.018,.052,.062,.069);
  for(let i=0;i<4;i++) {
    ellipsoid(parent,lace,x,.118-i*.005,.005+i*.019,.037,.004,.005,i%2?.05:-.05);
  }
}

function createHead(body,look,skin) {
  const head=group(body,0,1.535,.006);
  const hair=material(look.hair,.69), highlight=material(look.highlight,.82);
  const mouth=material(look.lips,.7), brow=material(look.hair);
  ellipsoid(body,skin,0,1.468,.002,.053,.095,.052);
  loft(head,[
    [-.073,.022,.039,0,.028],[-.063,.043,.057,0,.024],
    [-.036,.063,.070,0,.019],[-.005,.083,.079,0,.016],
    [.036,.098,.089,0,.009],[.077,.104,.097],
    [.122,.101,.094],[.160,.094,.084],[.192,.073,.064],
    [.212,.048,.048],[.224,.004,.009]
  ],skin);
  for(const side of [-1,1]) {
    ellipsoid(head,skin,side*.103,.056,-.004,.021,.034,.021);
    const gold=material(0xcfab65,.28);
    const hoop=new T.Mesh(new T.TorusGeometry(.016,.0027,8,24),gold);
    hoop.position.set(side*.113,.028,.014);head.add(hoop);
  }
  const eyes=[];
  for(const side of [-1,1]){
    const eye=group(head,side*.041,.090,.096);
    eye.rotation.y=side*.22;
    const rim=ellipsoid(eye,brow,0,0,0,.026,.0095,.005);
    const irisGroup=group(eye);
    ellipsoid(irisGroup,eyeWhite,0,-.0002,.004,.024,.0085,.004);
    ellipsoid(irisGroup,material(look.iris,.4),side*-.001,.001,.010,.009,.008,.003);
    ellipsoid(irisGroup,pupils,0,.001,.013,.0049,.0058,.0014);
    ellipsoid(irisGroup,catchlight,-.003,.004,.014,.002,.002,.001);
    const lid=ellipsoid(eye,skin,0,.005,.014,.026,.0075,.003);
    lid.visible=false;
    eyes.push({rim,irisGroup,lid});
    tube(head,[[side*.019,.118,.096],[side*.039,.126,.095],[side*.064,.123,.080],[side*.075,.115,.07]],.0042,brow,12);
  }
  ellipsoid(head,skin,0,.062,.091,.021,.042,.025);
  ellipsoid(head,skin,0,.039,.112,.024,.019,.018);
  ellipsoid(head,skin,-.017,.032,.103,.013,.010,.013);
  ellipsoid(head,skin,.017,.032,.103,.013,.010,.013);
  ellipsoid(head,mouth,-.011,.005,.101,.022,.007,.010,.10);
  ellipsoid(head,mouth,.011,.005,.101,.022,.007,.010,-.10);
  ellipsoid(head,mouth,0,-.006,.101,.031,.008,.011);
  tube(head,[[-.027,0,.105],[0,-.001,.113],[.027,0,.105]],.0019,material(look.mouthLine),8);
  ellipsoid(head,hair,0,.155,-.020,.111,.077,.113);
  ellipsoid(head,hair,0,.082,-.053,.107,.118,.070);

  for(const side of [-1,1]){
    for(let i=0;i<9;i++){
      const offset=i/8, x=(.036+offset*.059)*side;
      if(look.braided){
        const points=Array.from({length:22},(_,j)=>{
          const f=j/21, curl=Math.sin(f*19)*.003;
          return [x*(1+f*.27)+curl, .191-f*(.36+offset*.036), .045+Math.sin(f*4)*.03+offset*.015];
        });
        const rootPath=[
          [side*(.003+offset*.024),.226-offset*.009,-.015+offset*.035],
          [side*(.025+offset*.044),.220-offset*.013,.043+offset*.007],
          ...points,
        ];
        tube(head,rootPath,.0078,i%3===0?highlight:hair,56);
        const twist=points.map(([a,b,c],j)=>[a+.006*Math.cos(j*2.4),b,c+.006*Math.sin(j*2.4)]);
        tube(head,twist,.0022,hair,48);
      }else{
        const points=[
          [side*(.011+offset*.03),.207-offset*.017,.028+offset*.017],
          [side*(.088+offset*.028),.149,.045-offset*.017],
          [side*(.099+offset*.028),.047,.061-offset*.012],
          [side*(.123+offset*.041),-.067,.077+offset*.023],
          [side*(.119+offset*.023),-.148,.101+offset*.025],
          [side*(.155+offset*.018),-.205,.104+offset*.022],
          [side*(.132+offset*.04),-.264-offset*.016,.111+offset*.017]
        ];
        tube(head,points,.0125,i%4===0?highlight:hair,32);
      }
    }
  }
  return {head,eyes};
}

function createHand(wrist,side,skin) {
  const hand=group(wrist,0,-.018,.004);
  ellipsoid(hand,skin,0,-.025,0,.028,.051,.020);
  const fingers=[];
  for(let i=0;i<4;i++){
    const finger=group(hand,(i-1.5)*.013,-.053,.002);
    const length=[.032,.045,.048,.040][i];
    finger.rotation.z=(i-1.5)*.045;
    ellipsoid(finger,skin,0,-length*.30,.002,.0073,length*.44,.0075);
    const tip=group(finger,0,-length*.56,.003);
    ellipsoid(tip,skin,0,-length*.18,0,.0066,length*.30,.0072);
    fingers.push({finger,tip,i});
  }
  const thumb=ellipsoid(hand,skin,-side*.025,-.026,.012,.011,.032,.012,-side*.35);
  return {hand,fingers,thumb};
}

function createArm(body,side,skin,width) {
  const shoulder=group(body,side*width,1.379,.003);
  shoulder.rotation.z=side*.105;
  loft(shoulder,[[-.245,.034,.037],[-.20,.038,.043],[-.10,.046,.048],[-.025,.052,.053],[.035,.027,.035]],skin);
  const elbow=group(shoulder,0,-.23,0);
  ellipsoid(elbow,skin,0,.004,0,.035,.039,.036);
  loft(elbow,[[-.228,.021,.022],[-.181,.025,.027],[-.095,.034,.034],[-.018,.035,.037],[.008,.034,.036]],skin);
  const wrist=group(elbow,0,-.216,0);
  const hands=createHand(wrist,side,skin);
  return {side,shoulder,elbow,wrist,...hands};
}

function createTop(character,id) {
  const spec=fabric[id], mesh=group(character.body);
  const mat=material(spec.color), rib=material(new T.Color(spec.color).multiplyScalar(.85));
  const w=character.width;
  const rings=[
    [spec.length,.156*w,.095],[spec.length+.019,.160*w,.098],
    [1.118,.143*w,.100],[1.207,.151*w,.111],
    [1.300,.170*w,.116],[1.365,.179*w,.099],
    [1.420,.150*w,.078],[1.448,.063,.056]
  ];
  loft(mesh,rings,mat,0,tau,.018);
  loft(mesh,[[spec.length,.157*w,.098],[spec.length+.018,.162*w,.100]],rib);
  loft(mesh,[[1.437,.066,.057],[1.451,.065,.059]],rib);
  print(mesh,rings,id);
  if(spec.hood){
    const hood=ellipsoid(mesh,mat,0,1.426,-.074,.110,.089,.055);
    hood.rotation.x=.23;
    const pocket=ellipsoid(mesh,mat,0,1.062,.090,.109,.057,.018);
    pocket.castShadow=true;
    for(const side of [-1,1]) tube(mesh,[[side*.069,1.107,.103],[side*.09,1.074,.114],[side*.111,1.044,.104]],.0024,rib,10);
  }
  if(spec.zip){
    tube(mesh,[[0,spec.length,.104],[0,1.15,.106],[0,1.30,.121],[0,1.44,.070]],.004,material(0x483f35));
    ellipsoid(mesh,material(0x9c8972,.35),0,1.383,.103,.009,.018,.006);
  }
  const pieces=[mesh];
  for(const arm of character.arms){
    const sleeve=group(arm.shoulder);
    const end=spec.hood?-.252:-.173;
    loft(sleeve,[[end,.051,.052],[end+.018,.055,.056],[-.12,.057,.060],[-.033,.067,.066],[.028,.055,.059],[.050,.021,.031]],mat,0,tau,.025);
    pieces.push(sleeve);
    if(spec.hood){
      const lower=group(arm.elbow);
      loft(lower,[[-.219,.028,.029],[-.198,.038,.039],[-.16,.041,.044],[-.105,.044,.048],[-.042,.046,.049],[.017,.051,.052]],mat,0,tau,.035);
      loft(lower,[[-.224,.028,.030],[-.19,.032,.035]],rib);
      pieces.push(lower);
    }
  }
  return pieces;
}

function createPants(character,id){
  const mesh=group(character.root), mat=material(fabric[id].color);
  const rib=material(new T.Color(fabric[id].color).multiplyScalar(.86));
  const w=character.width;
  loft(mesh,[[.974,.151*w,.098],[1.013,.145*w,.096]],rib);
  for(const side of [-1,1]){
    const leg=group(mesh);
    const x=side*.086*w;
    const rings=[
      [.088,.066,.070,x+side*.012,.006],[.109,.066,.073,x+side*.012,.006],
      [.146,.063,.066,x+side*.012],[.25,.062,.062,x+side*.009],
      [.43,.066,.067,x+side*.005],[.60,.075,.082,x+side*.002],
      [.73,.085,.088,x],[.79,.086,.090,x],
      [.84,.115*w,.096,x,0,.55,side],[.90,.159*w,.103,x,0,1,side],
      [.975,.150*w,.096,x,0,1,side],[1.006,.143*w,.093,x,0,1,side],
    ];
    loft(leg,rings,mat,0,tau,.036);
    loft(leg,[[.088,.066,.071,x+side*.012,.006],[.106,.068,.074,x+side*.012,.006]],rib);
    if(side===1) print(leg,rings,id,.36);
  }
  for (const side of [-1,1]) tube(mesh,[[side*.012,.995,.102],[side*.012,.956,.117],[side*.024,.917,.108]],.0028,rib,12);
  return [mesh];
}

function createCharacter(scene,look) {
  const root=group(scene), lean=group(root,0,.98,0), body=group(lean,0,-.98,0);
  const skin=material(look.skin,.68);
  const character={root,body,lean,width:look.width,top:{},bottom:{}};
  const {head,eyes}=createHead(body,look,skin);
  for (const side of [-1,1]) shoe(root,side*.097*look.width);
  const arms=[-1,1].map(side=>createArm(body,side,skin,.166*look.width));
  Object.assign(character,{head,eyes,arms,offset:look.offset});
  for(const id of ["world","love","short","sketch","athletics"]) character.top[id]=createTop(character,id);
  for(const id of ["oat","retro"]) character.bottom[id]=createPants(character,id);
  return character;
}

export function mountWardrobe(host) {
  const renderer=new T.WebGLRenderer({alpha:false,antialias:true,powerPreference:"low-power"});
  renderer.setClearColor(0xffffff);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.05;
  renderer.domElement.className="wardrobe-canvas";
  host.append(renderer.domElement);
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,22);
  camera.position.set(0,1.11,5.9);
  camera.lookAt(0,.91,0);
  scene.add(new T.HemisphereLight(0xffffff,0xd4cabe,1.65));
  const key=new T.DirectionalLight(0xfff5e9,1.6);
  key.position.set(-2,4,3);
  scene.add(key);
  const bounce=new T.DirectionalLight(0xeaf0ff,1.15);
  bounce.position.set(2,2,-1.5);
  scene.add(bounce);

  const shades=document.createElement("canvas");
  shades.width=shades.height=128;
  const ctx=shades.getContext("2d");
  const shadow=ctx.createRadialGradient(64,64,3,64,64,61);
  shadow.addColorStop(0,"rgba(68,58,47,.21)");
  shadow.addColorStop(.42,"rgba(68,58,47,.12)");
  shadow.addColorStop(1,"rgba(68,58,47,0)");
  ctx.fillStyle=shadow;ctx.fillRect(0,0,128,128);
  const floor=new T.Mesh(new T.PlaneGeometry(.65,.40),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(shades),transparent:true,depthWrite:false
  }));
  floor.rotation.x=-Math.PI/2;floor.position.y=.008;scene.add(floor);

  const cast={
    braids:createCharacter(scene,{skin:0x9e6045,hair:0x211a1b,highlight:0x473227,iris:0x59372a,lips:0xa56860,mouthLine:0x67433a,width:.96,braided:true,offset:0}),
    waves:createCharacter(scene,{skin:0xbc7f5c,hair:0x392822,highlight:0x80654f,iris:0x594735,lips:0xaf7769,mouthLine:0x744d42,width:1.04,braided:false,offset:1.1})
  };
  let active=cast.braids, currentTop,currentBottom;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const epoch=performance.now();
  function size(){
    const {width,height}=host.getBoundingClientRect();
    if(!width||!height)return;
    const aspect=width/height;
    camera.top=1.02;camera.bottom=-1.02;
    camera.left=-1.02*aspect;camera.right=1.02*aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    renderer.render(scene,camera);
  }
  const resize=new ResizeObserver(size);
  resize.observe(host);
  size();

  function animate(now){
    if(document.hidden)return;
    const t=reduced.matches?0:(now-epoch)/1000+active.offset;
    const phase=t%4.8;
    const blink=phase>3.75&&phase<3.92?Math.sin((phase-3.75)/.17*Math.PI):0;
    active.lean.rotation.z=.013*Math.sin(t*1.75);
    active.lean.rotation.x=.012*Math.sin(t*1.21);
    active.head.rotation.y=.025*Math.sin(t*1.06+.15);
    for(const eye of active.eyes){
      eye.irisGroup.scale.y=Math.max(.035,1-blink);
      eye.rim.scale.y=.0095*Math.max(.12,1-blink);
      eye.lid.visible=blink>.62;
    }
    for(const arm of active.arms){
      arm.shoulder.rotation.z=arm.side*(.105+.011*Math.sin(t*1.75+arm.side));
      arm.elbow.rotation.x=-.09+.028*Math.sin(t*1.6+arm.side);
      for(const {finger,tip,i} of arm.fingers){
        const curl=.15+.11*Math.sin(t*2.15+i*.51+arm.side*.8);
        finger.rotation.x=curl;
        tip.rotation.x=curl*.75;
      }
    }
    renderer.render(scene,camera);
  }
  renderer.setAnimationLoop(animate);
  return function setLook(character,top,bottom){
    if(active===cast[character]&&currentTop===top&&currentBottom===bottom)return;
    active=cast[character]; currentTop=top; currentBottom=bottom;
    for(const model of Object.values(cast)){
      model.root.visible=model===active;
      for(const [id,pieces] of Object.entries(model.top)) for(const piece of pieces) piece.visible=id===top;
      for(const [id,pieces] of Object.entries(model.bottom)) for(const piece of pieces) piece.visible=id===bottom;
    }
    renderer.render(scene,camera);
  };
}
