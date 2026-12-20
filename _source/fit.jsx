// Site images supply the print, fabric color and texture. Grey model plates supply silhouette and light.
const ASL='custom-1784768577614', ATH='custom-1784768729323', RET='custom-1784768799561', ZIP='foreign-zip-up';
// Each flat lay uses its own origin and scale (model pixels per catalog unit).
// Use one scale on both axes to keep lettering and logos in proportion.
const cuts={
 1:[100,55,2.55],3:[100,55,2.43],4:[100,55,2.91],5:[100,61,2.55],
 7:[100,56,2.55],[ASL]:[100,56,2.6],[ATH]:[100,61,2.56],[ZIP]:[100,71,2.42],
 'stacked-logo-pull-over':[100,71,2.36],'graffiti-pull-over':[100,71,2.36],
 'skeleton-pull-over':[100,68,2.25]
};
// Sample broad areas of unprinted fabric instead of a single highlight or seam.
function fabric(src,id){
 if(src.cloth)return src.cloth;
 const areas=id===RET||id===8?[[79,56,94,98],[74,112,89,157]]:
 id===ATH?[[65,81,71,117],[129,81,135,117],[75,128,95,140]]:
 id===4?[[69,60,84,92],[81,149,119,154]]:
 id===5?[[66,69,79,125],[118,106,131,130]]:
 id===ZIP?[[70,78,92,85],[75,107,125,135]]:
 [[70,63,84,72],[77,126,123,140],[68,104,75,130]];
 const rgb=[[],[],[]];
 for(const [x,y,w,h] of areas)for(let a=x;a<w;a++)for(let b=y;b<h;b++){
  const k=pos(a,b);for(let j=0;j<3;j++)rgb[j].push(src[k+j]);
 }
 return src.cloth=rgb.map(v=>v.sort((a,b)=>a-b)[v.length>>1]);
}
// Lower limits of printed artwork prevent studio-photo creases from being
// projected onto blank fabric below the print.
const inkEnd={1:136,3:129,4:157,5:142,7:99,[ASL]:90,[ZIP]:106,[ATH]:151,
 'stacked-logo-pull-over':110,'graffiti-pull-over':119,'skeleton-pull-over':104};
const cache=new Map();
function photo(src){
 if(!cache.has(src)&&cache.size>=10)cache.delete(cache.keys().next().value);
 if(!cache.has(src))cache.set(src,new Promise((yes,no)=>{const im=new Image();im.onload=()=>yes(im);im.onerror=()=>{cache.delete(src);no(Error(src))};im.src=src}));
 const pending=cache.get(src);cache.delete(src);cache.set(src,pending);return pending
}
async function texture(src){
 const im=await photo(src);
 if(!im.pixels){
 const c=document.createElement('canvas');c.width=c.height=800;
 const ctx=c.getContext('2d');ctx.drawImage(im,0,0,800,800);im.pixels=ctx.getImageData(0,0,800,800).data;
 }
 return im.pixels
}
const clamp=(a,lo,hi)=>Math.max(lo,Math.min(hi,a));
function pos(x,y){return (Math.floor(y*4)*800+Math.floor(x*4))*4}
// Match the reference's straight legs to each shirt hem. Keep the model's hands in front.
function straightLeg(ctx,plate,hem){
 const old=ctx.getImageData(0,hem,512,620-hem).data;
 ctx.fillStyle='white';ctx.fillRect(0,hem,512,1024-hem);
 ctx.drawImage(plate,111,4,324,598,118,hem,276,1024-hem);
 const region=ctx.getImageData(0,hem,512,620-hem), pixels=region.data;
 for(let y=hem;y<607;y++)for(let x=105;x<407;x++){
   const i=4*((y-hem)*512+x),a=Math.abs(x-256);
   if(a<72)continue;
   const skin=clamp((old[i]-old[i+2]-5)/18,0,1);
   const cuff=clamp((a-97)/6,0,1)*clamp((544-y)/7,0,1)*clamp((220-old[i+1])/35,0,1);
   const cover=Math.max(skin,cuff);
   for(let j=0;j<3;j++)pixels[i+j]+=cover*(old[i+j]-pixels[i+j]);
 }
 ctx.putImageData(region,0,hem)
}
// Native listing artwork. Clip along the print outline so the studio lighting
// and folds of the catalog photo never show up as a rectangle on the thigh.
async function printLeg(ctx,pants,female){
 const retro=pants.id===RET, art=await photo(pants.img);
 const outline=retro?
 'M121 85L195 141 195 110 205 112 251 63 262 198 241 224 261 233 271 351 254 339 265 484 291 482 301 582 274 570 279 641 307 651 315 751 287 733 297 843 321 852 331 953 304 932Q314 1005 249 996Q199 992 197 943L192 853 107 782 186 804 154 434 98 388 149 381 139 260 109 236 133 215Z':
 'M64 188L132 178Q148 177 146 195L98 240 146 232Q159 239 150 247L80 257Q65 255 70 239L113 197 66 203Q60 196 64 188Z M147 211A39 37 -10 1 0 225 201A39 37 -10 1 0 147 211Z M161 210A25 23 -10 1 0 211 203A25 23 -10 1 0 161 210Z M222 166L292 156Q305 161 295 170L251 177 301 205Q312 218 301 224L236 236Q223 233 230 222L275 214 224 183Q216 176 222 166Z';
 ctx.save();
 ctx.translate(retro?289:292,retro?(female?600:592):580);
 const scale=(retro?.455:.48)/3;
 ctx.scale(scale,scale);
 ctx.clip(new Path2D(outline),'evenodd');
 const sx=art.naturalWidth/1200,sy=art.naturalHeight/1200;
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(art,680*sx,395*sy,130*sx,350*sy,0,0,390,1050);
 ctx.restore();
}
// Reconstruct the edge between skin and cloth using local surface colours.
// Only process the wrist and hand area so fabric prints are untouched.
function softenHands(data,original,hem){
 const out=data.data, pixels=out.slice(), skin=new Float32Array(512*630);
 for(let y=hem-29;y<624;y++)for(let x=77;x<437;x++){
  const k=y*512+x,i=k*4;
  skin[k]=clamp((original[i]-original[i+2]-11)/33,0,1);
 }
 for(let y=hem-20;y<618;y++)for(let x=86;x<429;x++){
  const a=Math.abs(x-256);
  if(a<65||a>161)continue;
  const k=y*512+x,i=k*4;
  let s=0,f=0,sr=0,sg=0,sb=0,fr=0,fg=0,fb=0,edge=0;
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
   const n=k+512*dy+dx,j=n*4,q=dx*dx+dy*dy;
   if(q>16)continue;
   const w=1/(1+q),v=skin[n];
   if(q<=4)edge+=v;
   if(v>.85&&original[j]>108){s+=w;sr+=w*original[j];sg+=w*original[j+1];sb+=w*original[j+2]}
   if(v<.08&&original[j+1]>65&&pixels[j+1]>52){f+=w;fr+=w*pixels[j];fg+=w*pixels[j+1];fb+=w*pixels[j+2]}
  }
  if(!s||!f||edge>=12.9&&pixels[i]>95)continue;
  const coverage=clamp((edge/13-.14)/.72,0,1);
  const mix=clamp((132-Math.min(pixels[i+1],original[i+1]))/55,.24,1)*clamp(s*4,0,1);
  const shadow=(y>hem&&a<101)?.93:1;
  const u=mix*coverage*.98/s, v=mix*(1-coverage)*shadow/f;
  out[i]=pixels[i]*(1-mix)+u*sr+v*fr;
  out[i+1]=pixels[i+1]*(1-mix)+u*sg+v*fg;
  out[i+2]=pixels[i+2]*(1-mix)+u*sb+v*fb;
 }
 // Recover the small occluded strips between the fingers from neighbouring
 // illuminated fabric. Only fill pixels along a skin boundary.
 const lit=out.slice();
 for(let y=hem-4;y<616;y++)for(let x=100;x<413;x++){
   const a=Math.abs(x-256), i=(y*512+x)*4;
   if(a<65||a>110||lit[i+1]>122||lit[i]-lit[i+1]>39)continue;
   let n=0,red=0,green=0,blue=0,near=false;
   for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){
     const j=i+4*(512*v+u);
     if(lit[j]>lit[j+2]+40 && lit[j]>lit[j+1]+24)near=true;
     if(lit[j+1]<lit[i+1]+35)continue;
     const weight=1/(1+v*v+u*u);
     n+=weight;red+=lit[j]*weight;green+=lit[j+1]*weight;blue+=lit[j+2]*weight
   }
   if(near&&n>1.4&&green/n>136){
    const amount=clamp((green/n-lit[i+1]-35)/115,0,.74);
    out[i]+=amount*(red/n-lit[i]);out[i+1]+=amount*(green/n-lit[i+1]);out[i+2]+=amount*(blue/n-lit[i+2])
   }
 }
}

// The templates have no measured body circumferences. Chart deltas control
// visible ease and length, not a prediction of whether a size will fit.
const steps=['XS','S','M','L','XL','XXL'];
function gradeFor(item,sizes,female){
 const chart=sizeCharts[item.id], size=sizes[item.key]||'M';
 const n=steps.indexOf(size)-2;
 const i=chart?.sizes.indexOf(size);
 const measure=(name,otherwise)=>chart?.values[chart.labels.indexOf(name)]?.[i]??otherwise;
 const unit=(female?904/65:918/70);
 const short=[1,3,4].includes(item.id);
 const chest=measure('Chest width',25+n*.8);
 const length=measure('Length',27.2+n*.8);
 const shoulder=measure('Shoulder',chest);
 const sleeve=measure('Sleeve',22.8+n*.4);
 // Ease is shared between front, back and sides. A cuff pools extra fabric.
 const width=clamp((chest-24.4)*3.55+(female?4:0),-16,17);
 const drop=clamp((length-27.2)*unit*.83+(female?10:0),-46,49);
 const reach=clamp((sleeve-(short?9.4:23)+(shoulder-24)*.22)*unit*(short?.66:.38)+(female?4:0),-20,20);
 return {width,drop,reach,short,n};
}
function ramp(lo,hi,v){
 const t=clamp((v-lo)/(hi-lo),0,1);return t*t*(3-2*t)
}
// Resample only the dressed region. Pin the face, wrists and shoes. The
// central panel, arms and trouser legs have separate falloff zones.
function drape(ctx,hem,top,inner,bottom,unzip,female,original){
 const frame=ctx.getImageData(0,0,512,1024), dst=frame.data,src=dst.slice();
 const cuff=female?924:914;
 // Hands sit in front of both the hem and the upper thigh. Extend fabric
 // under this occlusion so resampling can't duplicate a finger at a new hem.
 const hand=new Uint8Array(512*624);
 for(let y=450;y<620;y++)for(const sign of [-1,1]){
  let nearest=58;
  for(let a=59;a<156;a++){
   const x=256+sign*a,k=y*512+x,i=k*4;
   if(original[i]-original[i+2]>14&&original[i]-original[i+1]>6){
    hand[k]=1;
    if(a<112){
     const from=4*(y*512+256+sign*nearest);
     for(let j=0;j<3;j++)src[i+j]=src[from+j];
    }
   }else if(a<88&&original[i+1]<218)nearest=a;
  }
 }
 for(let y=183;y<953;y++){
  const upper=ramp(185,279,y)*(1-ramp(top.short?365:438,top.short?422:533,y));
  const leg=ramp(565,650,y)*(1-ramp(cuff-20,cuff+28,y));
  const stack=ramp(705,cuff-8,y)*(1-ramp(cuff,cuff+32,y));
  const sleeve=top.reach*ramp(211,top.short?338:461,y)*(1-ramp(top.short?366:470,top.short?442:535,y));
  for(let x=44;x<468;x++){
   const dx=x-256,a=Math.abs(dx),side=Math.sign(dx);
   let sx=x,sy=y;
   if(y<650){
    const arm=ramp(81,116,a);
    const center=unzip?1-ramp(26,47,a):0;
    const drop=top.drop+center*clamp(inner.drop-top.drop,-13,13);
    const edge=hem+drop;
    const waist=ramp(315,edge,y)*(1-ramp(edge,647,y));
    const body=1-ramp(84,105,a);
    sy-=drop*waist*body+sleeve*arm;
    // Keep logos near their original physical width. Move more fabric
    // at the side seam than at the centre of the chest.
    const extent=top.short?160:171;
    const pull=ramp(27,extent,a);
    sx-=side*top.width*upper*pull*(top.short?1-ramp(300,368,y)*(1-ramp(126,164,a)):1);
    if(top.short) sx-=side*top.width*.48*ramp(50,96,a)*(1-arm)*ramp(363,412,y)*(1-ramp(452,512,y));
   }
   if(leg&&a<156){
    const axis=52+15*ramp(602,900,y);
    const spread=bottom.n*(.042+.009*ramp(760,898,y));
    sx-=side*(a-axis)*spread*leg*ramp(0,20,a);
    sy-=bottom.n*3.4*stack;
   }
   if((sx===x&&sy===y)||hand[y*512+x])continue;
   const px=Math.floor(sx),py=Math.floor(sy),u=sx-px,v=sy-py;
   const at=(py*512+px)*4,to=(y*512+x)*4;
   for(let j=0;j<3;j++){
    const k=at+j;
    dst[to+j]=(src[k]*(1-u)+src[k+4]*u)*(1-v)+(src[k+2048]*(1-u)+src[k+2052]*u)*v;
   }
  }
 }
 ctx.putImageData(frame,0,0)
}

// Cache only the most recent ungraded outfit. A size change should not
// rebuild the photographic texture, hand matte or leg artwork.
let lastLook;
async function renderLook(model,tee,outer,pants,open,sizes={}){
 const female=model==='woman', top=outer||tee, key=top.id, zip=[ZIP,ATH].includes(key);
 const shape=gradeFor(top,sizes,female),inner=gradeFor(tee,sizes,female),lower=gradeFor(pants,sizes,female);
 const idx=zip?open?2:5:outer?key===7?4:1:key===ASL?3:0;
 const col=idx%3, center=(female?[263,251,246]:[266,255,251])[col];
 const hem=(female?[530,524,528,531,525,532]:[529,517,526,530,517,524])[idx];
 const signature=[model,idx,top.img,pants.img,idx===2?tee.img+'@'+inner.width:''].join('|');
 const out=document.createElement('canvas');out.width=512;out.height=1024;
 const target=out.getContext('2d',{willReadFrequently:true});
 if(lastLook?.signature!==signature){
 const [base,shirt,jacket,leg]=await Promise.all([photo('/studio/fit/'+model+(idx>=3?'long':'')+'.webp'),texture(idx===2?tee.img:top.img),texture(top.img),texture(pants.img)]);
 if(idx===2)fabric(shirt,tee.id);fabric(jacket,key);fabric(leg,pants.id);
 const athletic=key===ATH?jacket:null;
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=1024;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(base,col*512,0,512,1024,256-center,0,512,1024);
 const original=ctx.getImageData(0,0,512,624).data;
 if(!female)straightLeg(ctx,await photo("/studio/fit/straight.webp"),hem);
 const data=ctx.getImageData(0,0,512,1024),d=data.data;
 for(let y=156;y<961;y++)for(let x=68;x<445;x++){
  const i=(y*512+x)*4,r=d[i],g=d[i+1],b=d[i+2],dx=x-256,a=Math.abs(dx);
  const under=idx===2&&b>r+24&&b>g+12&&a<63&&y<525;
  if(!under&&(r>g+14||r>b+18||g>r+13||b>r+16||g>236))continue;
  if(y<190 && (idx===0||idx===3||idx===4) && (a>55||y<176))continue;
  if(y<218&&a>60&&a<76&&y<193&&g<60)continue;
  if(y>895&&a<11)continue;
  if(!female&&y>hem&&g>190)continue;
  if(!female && y>hem+Math.round((1024-hem)*.79)+Math.max(0,Math.abs(a-67)-12)*.19)continue;
  if(y>910){
    const shoe=Math.abs(a-65);
    if(y>(female?935:932)+Math.max(0,shoe-13)*.56||a>123)continue;
  }
  let src,k,light,blend=1,fade=0;
  const edgeY=female&&idx===2 ? (a<47 ? 523 : 536-(a-47)*.09) : hem;
  const isPants=y>=edgeY && (y>548||a<100);
  if(isPants){
    src=leg;
    const t=clamp((y-hem)/412,0,1);
    const u=clamp((a-55-t*9)/49,-1,1);
    const sx=84-u*9-t*6;
    k=pos(sx,44+t*122);
    light=female?g/130:(.94+(g-133)/185)*(.99-.17*Math.exp(-(y-hem)/6));
  }else{
    const id=under?tee.id:key;src=under?shirt:jacket;
    const [cx,cy,baseScale]=cuts[id];
    const scale=baseScale*(under?1+inner.width*.003:1);
    const neck=(under?inner.drop*.21:0)+(female?221:211)+(id===4?9:id===ASL?13:id===7?29:id===5?17:id===3?20:id===1?13:31);
    const arm=102+(y<300?8:0), sleeve=a>arm;
    // The open zip separates the two front panels at the tee boundary.
    const shift=idx===2&&!under?Math.min(46,Math.max(0,(y-190)*.41)):0;
    const sx=cx+Math.sign(dx)*Math.max(0,a-shift)/(scale*(shift? .72:1));
    const sy=cy+(y-neck)/scale;
    const edge=id==='skeleton-pull-over'?44:id==='stacked-logo-pull-over'||id==='graffiti-pull-over'?43:37;
    const end=inkEnd[id];
    fade=clamp(Math.max((Math.abs(sx-cx)-edge+4)/4,(sy-end+8)/8,(cy+4-sy)/4,(a-arm+9)/9,(y-hem+18)/15),0,1);
    if(id===ATH)fade=clamp(Math.max((Math.abs(sx-cx)-24)/12,(sy-125)/25,(73-sy)/16,(a-arm+12)/12),0,1);
    if(id===ASL)fade=Math.max(fade,clamp((103-sx)/4,0,1));
    fade=fade*fade*(3-2*fade);
    k=pos(clamp(sx,1,198),clamp(sy,1,198));
    if(sleeve){
      fade=1;
      if((id===ZIP||id==='stacked-logo-pull-over'||id==='graffiti-pull-over')&&y>310&&y<458){
        const f=(y-310)/148;
        const outside=clamp((a-(126+f*12))/32,0,1);
        const rel=id===ZIP?45.5+f*17.5+outside*10.7:52+f*10+outside*6;
        k=pos(100+Math.sign(dx)*rel,id===ZIP?101+f*36:91+f*37);
        fade=1-clamp(Math.min(f*18,(1-f)*18,outside*3),0,1);
      }
    }
    if(idx===5&&a<3&&y<hem)continue;
    light=under?g/91:g/129;
    if(y<174&&a<50)continue;
  }
  if(g>195&&!under)blend=(236-g)/41;
  const base=src.cloth;
  // Retain the print but suppress low contrast fold shadows from the flat lay.
  const diff=Math.max(Math.abs(src[k]-base[0]),Math.abs(src[k+1]-base[1]),Math.abs(src[k+2]-base[2]));
  const amount=isPants?.24:(1-fade)*(src===athletic?.84:.41+.59*clamp((diff-19)/35,0,1));
  if(src===athletic){const wash=Math.exp(-(((y-271)/76)**2));light*=1+.23*wash*(.45+.55*fade);}
  const shade=light<1?Math.pow(Math.max(.02,light),.72):1+(light-1)*.47;
  for(let j=0;j<3;j++){
   const color=base[j]+(src[k+j]-base[j])*amount;
   const result=color*shade+Math.max(0,light-1)*9;
   d[i+j]=blend*result+(1-blend)*d[i+j]
  }
 }
 softenHands(data,original,hem);ctx.putImageData(data,0,0);await printLeg(ctx,pants,female);
 lastLook={signature,canvas,original};
 }
 target.drawImage(lastLook.canvas,0,0);
 drape(target,hem,shape,inner,lower,idx===2,female,lastLook.original);
 return out;
}
// Interface
const {useState:state,useEffect:effect,useRef:ref}=React;
const names=['Tops','Layers','Bottoms'];
const group=id=>[1,3,4,ASL].includes(id)?0:[8,RET].includes(id)?2:1;
const readBag=()=>{try{const b=JSON.parse(localStorage.getItem('ncl-bag-v1'));if(Array.isArray(b))return b}catch{}return []};
function Studio(){
 const [model,setModel]=state('man'),[tab,setTab]=state(1),[open,unzip]=state(true);
 const [ids,select]=state(['3:0',ZIP+':1','8:0']),[sizes,size]=state({}),[omit,exclude]=state({});
 const [cart,setCart]=state(readBag),[bag,showBag]=state(false),[review,showReview]=state(false);
 const [zoom,setZoom]=state(0),[detail,setDetail]=state(null),[waiting,setWait]=state(true),[error,fail]=state(false),[retry,again]=state(0);
 const [,refresh]=state(0),surface=ref(),rack=ref(),panel=ref();
 effect(()=>{const sync=()=>refresh(i=>i+1),update=()=>setCart(readBag());window.addEventListener('ncl-change',sync);window.addEventListener('storage',update);return()=>{window.removeEventListener('ncl-change',sync);window.removeEventListener('storage',update)}},[]);
 const list=window.NCL_DATA.products.filter(p=>p.price&&(cuts[p.id]||group(p.id)===2)).flatMap(p=>p.colors.map((c,i)=>({id:p.id,key:p.id+':'+i,title:p.name,price:p.price,models:p.models,sizes:p.sizes||NCL_DATA.sizes,...c})));
 list.sort((a,b)=>Number(b.id===ZIP&&b.name==='Pink')-Number(a.id===ZIP&&a.name==='Pink'));
 const slots=ids.map((k,i)=>!k&&i===1?null:list.find(v=>v.key===k)||list.find(v=>group(v.id)===i));
 const [tee,layer,bottom]=slots,zip=[ZIP,ATH].includes(layer?.id),items=slots.filter(Boolean);
 const chosen=items.filter(p=>!omit[p.key]),total=chosen.reduce((n,p)=>n+Number(p.price.replace('$','')),0);
 const variant=items.map(p=>p.img+'@'+(sizes[p.key]||'M')).join('|');
 effect(()=>{let dead=false;fail(false);setWait(true);
 renderLook(model,tee,layer,bottom,zip&&open,sizes).then(c=>{
  if(dead)return;const ctx=surface.current.getContext('2d');ctx.clearRect(0,0,512,1024);ctx.drawImage(c,0,0);setWait(false)
 }).catch(()=>{if(!dead){fail(true);setWait(false)}});return()=>{dead=true}
 },[variant,open,model,retry]);
 effect(()=>{if(review&&!panel.current.open)panel.current.showModal();else if(!review&&panel.current.open)panel.current.close()},[review]);
 function pick(p){
  const next=[...ids];next[tab]=p?.key||null;
  if(tab===0){if(layer&&!zip)next[1]=null;unzip(true)}
  if(tab===1){unzip(true);if(p&&![ZIP,ATH].includes(p.id))exclude(v=>({...v,[tee.key]:true}));else exclude(v=>({...v,[tee.key]:false}))}
  if(p){
   const previous=slots[tab];
   if(previous?.id===p.id&&p.sizes.includes(sizes[previous.key])&&!sizes[p.key])
    size(v=>({...v,[p.key]:v[previous.key]}));
   exclude(v=>({...v,[p.key]:false}));
  }
  select(next)
 }
 function save(next){setCart(next);try{localStorage.setItem('ncl-bag-v1',JSON.stringify(next))}catch{}}
 function add(){
  const next=cart.map(v=>({...v}));for(const p of chosen){
   const existing=next.find(v=>v.id===p.id&&v.color===p.name&&v.size===sizes[p.key]);
   if(existing)existing.qty++;
   else next.push({id:p.id,name:p.title,key:p.id+'-'+Date.now(),price:p.price,priceNum:Number(p.price.slice(1)),size:sizes[p.key],color:p.name,img:p.img,fill:p.tile,qty:1})
  }
  save(next);showReview(false);showBag(true)
 }
 const active=slots[tab];
 const previewSize=active&&(sizes[active.key]||'M');
 function trySize(v){
  size(prev=>({...prev,[active.key]:v}));
  exclude(prev=>({...prev,[active.key]:false}));
  if(tab===0){if(layer&&!zip)select([tee.key,null,bottom.key]);unzip(true)}
 }
 effect(()=>{const el=rack.current,btn=el.querySelector('[aria-pressed=true]');if(!btn)return;const a=btn.getBoundingClientRect(),b=el.getBoundingClientRect();if(a.right>b.right||a.left<b.left)el.scrollLeft+=a.left-b.left+(a.width-b.width)/2;if(a.bottom>b.bottom||a.top<b.top)el.scrollTop+=a.top-b.top+(a.height-b.height)/2},[tab,active?.key]);
 return <><div className="fit">
 <header><a href="/" aria-label="Back to store"><img width="64" src="img/logo-black.png" alt="Nonchalant"/></a><h1>Studio</h1><button onClick={()=>showBag(true)}>Bag ({cart.reduce((a,v)=>a+v.qty,0)})</button></header>
 <main>
 <div className={'stage zoom'+zoom}>
 <canvas ref={surface} width="512" height="1024" aria-label={'Outfit preview, '+items.map(v=>v.title+' in '+v.name+' size '+(sizes[v.key]||'M')).join(', ')} style={{opacity:error?0:waiting?.5:1}}/>
 <div className="models">{['woman','man'].map((m,i)=><button key={m} aria-label={i?'Male model':'Female model'} aria-pressed={model===m} onClick={()=>setModel(m)}><span style={{backgroundImage:'url(/studio/fit/'+m+'.webp)'}}/></button>)}</div>
 <span aria-live="polite" style={{position:'absolute',left:'5%',bottom:'5%',font:'500 11px var(--font-display)',background:'#ffffffed',padding:'5px 6px',borderRadius:4}}>Model {model==='man'?'5′10″':'5′5″'}</span>
 <button className="zoom"  onClick={()=>setZoom((zoom+1)%3)}>{['Zoom in','View pants','Full look'][zoom]}</button>
 {zip&&<button className="zip" onClick={()=>unzip(!open)}>{open?'Zip up':'Unzip'}</button>}
 {error?<button className="load" onClick={()=>again(retry+1)}>Preview unavailable · Retry</button>:waiting&&<span className="load">Dressing model…</span>}
 </div>
 <section className="rail">
 <div className="intro"><h2>Build a look</h2><p>Choose a tee, layer it and finish with sweats.</p></div>
 <nav>{names.map((v,i)=><button key={v} aria-pressed={tab===i} onClick={()=>{setTab(i);setZoom(0);}}>{v}</button>)}</nav>
 <div className="choice"><strong>{active?.title||'No outer layer'}</strong><span>{active&&active.name+' · '+active.price}</span></div>
 <div ref={rack} className="rack">
 {tab===1&&<button className="none" aria-pressed={!layer} onClick={()=>pick(null)}>None</button>}
 {list.filter(p=>group(p.id)===tab).map(p=><button key={p.key} aria-label={p.title+' '+p.name} title={p.title+' · '+p.name} aria-pressed={active?.key===p.key} onClick={()=>pick(p)}><img alt="" src={p.img}/></button>)}
 </div>
 <div className="finish">
 <div className="trySizes" role="group" aria-label="Preview size">
 {active?<><span>{sizes[active.key]?'Size':'Preview'}</span>{active.sizes.map(v=><button key={v} aria-pressed={v===previewSize} onClick={()=>trySize(v)}>{v}</button>)}</>:<span>Choose a layer to preview its fit.</span>}
 </div>
 <p>{active&&!sizeCharts[active.id]?'Estimated fit · Supplier sizing unconfirmed.':tab===0&&layer&&!(zip&&open)?'Select a size to view the tee.':'Estimated fit · Size guide in Review.'}</p>
 <button className="primary" onClick={()=>{setDetail(null);showReview(true)}}><span>Review outfit</span><span>${total} →</span></button></div>
 </section>
 </main>
 <dialog ref={panel} onCancel={()=>showReview(false)}><div className="bar"><h2>{detail?'Product photo':'Your outfit'}</h2><button onClick={()=>detail?setDetail(null):showReview(false)}>{detail?'Back':'Close'}</button></div>
 {detail?<><img className="detail" src={detail.src} alt={detail.title}/><p>{detail.title} · {detail.name}</p><div className="shots">{[detail.img,detail.back,...(detail.models||[])].map((src,i)=>src&&<button key={src} aria-pressed={detail.src===src} onClick={()=>setDetail({...detail,src})}>{i===0?'Front':i===1?'Back':'On body '+(i-1)}</button>)}</div></>:<>
 <p>Unselected pieces preview at M. Confirm each size below. Fit is approximate.</p>
 {items.map(p=><div key={p.key} className="row"><button className="photo" onClick={()=>setDetail({...p,src:p.img})}><img src={p.img} alt={p.title}/>View photo</button><div>
 <label><input type="checkbox" checked={!omit[p.key]} onChange={()=>exclude({...omit,[p.key]:!omit[p.key]})}/>{p.title}</label>
 <p>{p.name} · {p.price}{!sizeCharts[p.id]?' · Estimated fit':''}{p===tee&&layer&&!(open&&zip)?' · Under layer':''}</p>
 {!omit[p.key]&&<select aria-label={p.title+' size'} value={sizes[p.key]||''} onChange={e=>size({...sizes,[p.key]:e.target.value})}><option value="">Select size</option>{p.sizes.map(v=><option key={v}>{v}</option>)}</select>}
 </div>
 {!omit[p.key]&&sizeCharts[p.id]&&<details style={{gridColumn:'1 / -1',marginTop:-6}}><summary style={{fontSize:13,cursor:'pointer',padding:'5px 0'}}>Size guide</summary><Measurements id={p.id} size={sizes[p.key]}/></details>}
 </div>)}
 <button className="primary" disabled={!chosen.length||chosen.some(p=>!sizes[p.key])} onClick={add}>Add {chosen.length} to bag <span>${total}</span></button></>}</dialog>
 </div>
 <CartDrawer open={bag} items={cart} onClose={()=>showBag(false)} onQty={(key,d)=>save(cart.map(x=>x.key===key?{...x,qty:Math.max(1,x.qty+d)}:x))} onRemove={key=>save(cart.filter(x=>x.key!==key))} onNav={()=>showBag(false)}/>
 </>
}
ReactDOM.createRoot(document.getElementById('root')).render(<Studio/>)
