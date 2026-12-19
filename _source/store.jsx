// Bundle with esbuild 0.25.12 --bundle --minify --target=safari12,chrome70,firefox68 and react/react-dom 18.3.1. Update script filename in index.html after building.
window.React=require('react');window.ReactDOM=require('react-dom/client');window.IMG=p=>p;

;(()=>{
// Local reconstruction of the Nonchalant Design System component bundle.
// Provides window.NonchalantDesignSystem_440cc0 for the web UI kit.
(function () {
  const React = window.React;

  function Button({ variant = 'primary', size = 'md', fullWidth = false, disabled = false, type = 'button', as = 'button', href, children, style, ...rest }) {
    const sizes = {
      sm: { padding: '9px 18px', fontSize: 'var(--fs-2xs)', letterSpacing: 'var(--ls-wider)' },
      md: { padding: '14px 28px', fontSize: 'var(--fs-xs)', letterSpacing: 'var(--ls-wider)' },
      lg: { padding: '18px 40px', fontSize: 'var(--fs-sm)', letterSpacing: 'var(--ls-wide)' },
    };
    const variants = {
      primary: { background: 'var(--n-900)', color: 'var(--n-50)', border: '1px solid var(--n-900)' },
      secondary: { background: 'transparent', color: 'var(--n-900)', border: '1px solid var(--n-400)' },
      ghost: { background: 'transparent', color: 'var(--n-900)', border: '1px solid transparent' },
      accent: { background: 'var(--sienna)', color: 'var(--n-50)', border: '1px solid var(--sienna)' },
    };
    const base = {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
      width: fullWidth ? '100%' : 'auto', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)',
      textTransform: 'uppercase', textDecoration: 'none', borderRadius: 'var(--radius-pill)',
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1,
      transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)',
      whiteSpace: 'nowrap', ...sizes[size], ...variants[variant], ...style,
    };
    const Tag = href ? 'a' : as;
    return React.createElement(Tag, {
      type: href ? undefined : type, href, disabled, style: base,
      onMouseDown: (e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.98)'; },
      onMouseUp: (e) => { e.currentTarget.style.transform = 'scale(1)'; },
      onMouseLeave: (e) => { e.currentTarget.style.transform = 'scale(1)'; },
      ...rest,
    }, children);
  }

  function IconButton({ variant = 'ghost', size = 'md', round = false, disabled = false, 'aria-label': ariaLabel, children, style, ...rest }) {
    const dims = { sm: 34, md: 42, lg: 50 };
    const d = dims[size];
    const variants = {
      ghost: { background: 'transparent', color: 'var(--n-900)', border: '1px solid transparent' },
      outline: { background: 'transparent', color: 'var(--n-900)', border: '1px solid var(--n-300)' },
      solid: { background: 'var(--n-900)', color: 'var(--n-50)', border: '1px solid var(--n-900)' },
    };
    return React.createElement('button', {
      'aria-label': ariaLabel, disabled,
      style: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: d, height: d, padding: 0,
        borderRadius: round ? 'var(--radius-pill)' : 'var(--radius-md)', cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1, transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base) var(--ease-standard)',
        ...variants[variant], ...style,
      },
      onMouseEnter: (e) => { if (variant === 'ghost' && !disabled) e.currentTarget.style.background = 'var(--n-100)'; },
      onMouseLeave: (e) => { if (variant === 'ghost') e.currentTarget.style.background = 'transparent'; },
      ...rest,
    }, children);
  }

  function Badge({ children, tone = 'neutral', style, ...rest }) {
    const tones = {
      neutral: { background: 'var(--n-100)', color: 'var(--n-700)' },
      solid: { background: 'var(--n-900)', color: 'var(--n-50)' },
      accent: { background: 'var(--sand)', color: 'var(--umber)' },
      success: { background: '#E6EAE0', color: 'var(--success)' },
      error: { background: '#F3E2DF', color: 'var(--error)' },
    };
    return React.createElement('span', {
      style: {
        display: 'inline-flex', alignItems: 'center', padding: '5px 10px', font: 'var(--text-eyebrow)',
        letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', borderRadius: 'var(--radius-sm)',
        ...tones[tone], ...style,
      }, ...rest,
    }, children);
  }

  function ColorSwatch({ color, name, selected = false, size = 'md', onClick, style, ...rest }) {
    const dims = { sm: 18, md: 24, lg: 30 };
    const d = dims[size];
    return React.createElement('button', {
      onClick, 'aria-label': name, 'aria-pressed': selected, title: name,
      style: {
        width: d + 8, height: d + 8, padding: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '50%', border: `1px solid ${selected ? 'var(--n-900)' : 'transparent'}`, background: 'transparent',
        cursor: 'pointer', transition: 'border-color var(--dur-fast) var(--ease-standard)', ...style,
      }, ...rest,
    }, React.createElement('span', {
      style: { width: d, height: d, borderRadius: '50%', background: color, boxShadow: 'inset 0 0 0 1px rgba(38,30,22,0.12)', display: 'block' },
    }));
  }

  function SizeSwatch({ label, selected = false, disabled = false, onClick, style, ...rest }) {
    return React.createElement('button', {
      onClick: disabled ? undefined : onClick, disabled, 'aria-pressed': selected,
      style: {
        minWidth: 48, height: 44, padding: '0 12px', font: 'var(--text-body-sm)', fontFamily: 'var(--font-display)',
        fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase',
        color: disabled ? 'var(--n-400)' : selected ? 'var(--n-50)' : 'var(--n-900)',
        background: selected ? 'var(--n-900)' : 'transparent',
        border: `1px solid ${selected ? 'var(--n-900)' : 'var(--n-300)'}`, borderRadius: 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer', textDecoration: disabled ? 'line-through' : 'none',
        transition: 'all var(--dur-fast) var(--ease-standard)', ...style,
      },
      onMouseEnter: (e) => { if (!disabled && !selected) e.currentTarget.style.borderColor = 'var(--n-900)'; },
      onMouseLeave: (e) => { if (!selected) e.currentTarget.style.borderColor = 'var(--n-300)'; },
      ...rest,
    }, label);
  }

  function Tag({ children, selected = false, onRemove, onClick, style, ...rest }) {
    return React.createElement('span', {
      onClick,
      style: {
        display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '7px 14px', font: 'var(--text-body-sm)',
        color: selected ? 'var(--n-50)' : 'var(--n-800)', background: selected ? 'var(--n-900)' : 'var(--n-0)',
        border: `1px solid ${selected ? 'var(--n-900)' : 'var(--n-300)'}`, borderRadius: 'var(--radius-pill)',
        cursor: onClick ? 'pointer' : 'default', transition: 'all var(--dur-fast) var(--ease-standard)', ...style,
      }, ...rest,
    }, children, onRemove && React.createElement('button', {
      onClick: (e) => { e.stopPropagation(); onRemove(e); }, 'aria-label': 'Remove',
      style: { border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', padding: 0, fontSize: '13px', lineHeight: 1, opacity: 0.7 },
    }, '✕'));
  }

  function Divider({ label, vertical = false, style, ...rest }) {
    if (vertical) return React.createElement('div', { style: { width: 1, alignSelf: 'stretch', background: 'var(--border-default)', ...style }, ...rest });
    if (label) return React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', ...style }, ...rest },
      React.createElement('span', { style: { flex: 1, height: 1, background: 'var(--border-default)' } }),
      React.createElement('span', { style: { font: 'var(--text-eyebrow)', letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', color: 'var(--n-500)' } }, label),
      React.createElement('span', { style: { flex: 1, height: 1, background: 'var(--border-default)' } }));
    return React.createElement('hr', { style: { border: 'none', height: 1, background: 'var(--border-default)', margin: 0, ...style }, ...rest });
  }

  function Accordion({ title, children, defaultOpen = false, style, ...rest }) {
    const [open, setOpen] = React.useState(defaultOpen);
    return React.createElement('div', { style: { borderBottom: '1px solid var(--border-subtle)', ...style }, ...rest },
      React.createElement('button', {
        onClick: () => setOpen((o) => !o), 'aria-expanded': open,
        style: {
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
          padding: '18px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
          font: 'var(--text-eyebrow)', fontSize: 'var(--fs-sm)', letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', color: 'var(--n-900)',
        },
      }, title, React.createElement('span', { style: { fontSize: '18px', fontWeight: 300, transition: 'transform var(--dur-base) var(--ease-standard)', transform: open ? 'rotate(45deg)' : 'rotate(0)' } }, '+')),
      React.createElement('div', { style: { overflow: 'hidden', maxHeight: open ? '400px' : '0', transition: 'max-height var(--dur-slow) var(--ease-standard)' } },
        React.createElement('div', { style: { padding: '0 0 20px', font: 'var(--text-body-sm)', color: 'var(--n-600)', lineHeight: 'var(--lh-relaxed)' } }, children)));
  }

  function Checkbox({ label, checked, defaultChecked, disabled, onChange, style, ...rest }) {
    return React.createElement('label', {
      style: { display: 'inline-flex', alignItems: 'center', gap: '10px', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, font: 'var(--text-body-sm)', color: 'var(--n-800)', ...style },
    },
      React.createElement('input', { type: 'checkbox', checked, defaultChecked, disabled, onChange, style: { position: 'absolute', opacity: 0, width: 0, height: 0 }, ...rest }),
      React.createElement('span', {
        'aria-hidden': 'true',
        style: {
          width: 18, height: 18, flexShrink: 0, border: '1px solid var(--n-400)', borderRadius: 'var(--radius-xs)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: (checked ?? defaultChecked) ? 'var(--n-900)' : 'transparent',
          borderColor: (checked ?? defaultChecked) ? 'var(--n-900)' : 'var(--n-400)',
          transition: 'all var(--dur-fast) var(--ease-standard)',
        },
      }, React.createElement('svg', { width: 11, height: 11, viewBox: '0 0 12 12', fill: 'none', style: { opacity: (checked ?? defaultChecked) ? 1 : 0 } },
        React.createElement('path', { d: 'M2.5 6.2L4.8 8.5L9.5 3.5', stroke: 'var(--n-50)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))),
      label && React.createElement('span', null, label));
  }

  function ProductCard({ name, price, compareAt, image, swatchColor = 'var(--n-200)', colors = [], badge, style, ...rest }) {
    return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', cursor: 'pointer', ...style }, ...rest },
      React.createElement('div', { style: { position: 'relative', aspectRatio: '1 / 1', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: swatchColor } },
        image, badge && React.createElement('div', { style: { position: 'absolute', top: 12, left: 12 } }, React.createElement(Badge, { tone: 'neutral' }, badge))),
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' } },
          React.createElement('span', { style: { font: 'var(--text-body-sm)', color: 'var(--n-900)', fontWeight: 'var(--fw-medium)' } }, name),
          React.createElement('span', { style: { display: 'flex', gap: '8px', alignItems: 'baseline', whiteSpace: 'nowrap' } },
            compareAt && React.createElement('span', { style: { font: 'var(--text-caption)', color: 'var(--n-500)', textDecoration: 'line-through' } }, compareAt),
            React.createElement('span', { style: { font: 'var(--text-body-sm)', color: 'var(--n-900)' } }, price))),
        colors.length > 0 && React.createElement('div', { style: { display: 'flex', gap: '2px', marginTop: '2px' } },
          colors.map((c, i) => React.createElement(ColorSwatch, { key: i, color: c.color, name: c.name, size: 'sm', selected: i === 0 })))));
  }

  window.NonchalantDesignSystem_440cc0 = { Button, IconButton, Badge, ColorSwatch, SizeSwatch, Tag, Divider, Accordion, Checkbox, ProductCard };
})();

})();

;(()=>{
// Nonchalant — sample catalog using real product cutouts.
// Each color carries its own img (and optional back) + a warm `tile` tone for the gallery bg.
window.NCL_DATA = {
  nav: ['All', 'New', 'Tees', 'Hoodies', 'Bottoms', 'Basics', 'Sale'],
  products: [
    { id: 1, name: 'The World Tee', price: '$48', cat: 'Tees', isNew: true, badge: 'New',
      models: ['img/model-world-1.jpg','img/model-world-2.jpg','img/model-world-3.jpg','img/model-world-4.jpg'],
      colors: [
        { color:'#E4D6C0', name:'Bone', tile:'#E7DBC7', img:'img/world-tee.webp' },
        { color:'#1A1613', name:'Onyx', tile:'#D8CBB5', img:'img/world-tee.webp' },
      ] },
    { id: 3, name: 'Love NON Tee', price: '$40', cat: 'Tees', isNew: true, badge: 'Best seller',
      colors: [
        { color:'#D8C7B0', name:'Oat', tile:'#DFD0BA', img:'img/love-non-tee.webp' },
      ] },
    { id: 4, name: 'Ride Tee', price: '$44', cat: 'Tees',
      colors: [
        { color:'#D6C6B0', name:'Sand', tile:'#DECFB8', img:'img/zos-ride-tee-sand.webp' },
        { color:'#B7B7B7', name:'Grey', tile:'#DAD4C8', img:'img/zos-ride-tee-grey.webp' },
        { color:'#3C3A38', name:'Charcoal', tile:'#D3CABA', img:'img/zos-ride-tee-charcoal.webp' },
      ] },
    { id: 5, name: 'Sketch Hoodie', price: '$78', cat: 'Hoodies',
      colors: [
        { color:'#CFC3B0', name:'Ash', tile:'#DDD3C2', img:'img/skeleton-hoodie-front.webp', back:'img/skeleton-hoodie-back.webp' },
        { color:'#E8D24A', name:'Butter', tile:'#E9DCA8', img:'img/zos-hoodie-yellow.webp', back:'img/skeleton-hoodie-yellow.webp' },
      ] },
    { id: 6, name: 'Nonchalant Zip Hoodie', price: '$90', cat: 'Hoodies',
      colors: [
        { color:'#E6DAC6', name:'Bone', tile:'#E7DBC7', img:'img/nonchalant-zip-white.webp' },
        { color:'#7C5B42', name:'Brown', tile:'#DAC7B2', img:'img/nonchalant-zip-brown.webp' },
        { color:'#1A1613', name:'Onyx', tile:'#D6CAB6', img:'img/nonchalant-zip-black.webp' },
      ] },
    { id: 7, name: 'Nonchalant Crewneck', price: '$66', cat: 'Basics',
      colors: [
        { color:'#E7E7E7', name:'Ash', tile:'#DDD6C7', img:'img/nonchalant-crew-ash.webp' },
      ] },
    { id: 8, name: 'Sweatpants', price: '$68', cat: 'Bottoms',
      colors: [
        { color:'#D6C6B0', name:'Sand', tile:'#DECFB8', img:'img/zos-sweatpants-sand.webp' },
        { color:'#B9B3A8', name:'Fog', tile:'#D9D2C4', img:'img/zos-sweatpants-fog.webp' },
      ] },
    {"id": "stacked-logo-pull-over", "name": "Stacked Logo Hoodie \"pull-over\"", "price": "$78", "cat": "Hoodies", "isNew": true, "badge": "New", "fromDrop": true, "fit": "Boxy pull-over with stacked Nonchalant logos on the chest, blue sleeve graphics, and a kangaroo pocket.", "colors": [{"name": "Gray", "color": "#78787D", "tile": "#E6DAC6", "img": "drop-hoodies/stack-front.webp", "back": "drop-hoodies/stack-back.webp", "models": ["drop-hoodies/on-body/restyled/stack-woman.webp", "drop-hoodies/on-body/restyled/stack-man.webp"]}]},
    {"id": "skeleton-pull-over", "name": "Skeleton Hoodie \"pull-over\"", "price": "$78", "cat": "Hoodies", "isNew": true, "badge": "New", "fromDrop": true, "fit": "Black pull-over with a small chest graphic, a skeleton back print, and a kangaroo pocket.", "colors": [{"name": "Black", "color": "#252525", "tile": "#E6DAC6", "img": "drop-hoodies/skeleton-front.webp", "back": "drop-hoodies/skeleton-back.webp", "models": ["drop-hoodies/on-body/restyled/skeleton-woman.webp", "drop-hoodies/on-body/restyled/skeleton-woman-back.webp", "drop-hoodies/on-body/restyled/skeleton-man.webp", "drop-hoodies/on-body/restyled/skeleton-man-back.webp"]}]},
    {"id": "graffiti-pull-over", "name": "Graffiti Hoodie \"pull-over\"", "price": "$78", "cat": "Hoodies", "isNew": true, "badge": "New", "fromDrop": true, "fit": "Gray pull-over with a washed graffiti front print and a kangaroo pocket.", "colors": [{"name": "Gray", "color": "#78787D", "tile": "#E6DAC6", "img": "drop-hoodies/graffiti-front.webp", "models": ["drop-hoodies/on-body/restyled/graffiti-woman.webp", "drop-hoodies/on-body/restyled/graffiti-man.webp"]}]},
    {"id": "foreign-zip-up", "name": "Foreign Hoodie \"zip-up\"", "price": "$78", "cat": "Hoodies", "isNew": true, "badge": "New", "fromDrop": true, "fit": "Full-zip hoodie with a yellow Nonchalant chest graphic, printed sleeves, and split front pockets.", "colors": [{"name": "Slate", "color": "#45505B", "tile": "#E6DAC6", "img": "drop-hoodies/zip-blue-front.webp", "back": "drop-hoodies/zip-blue-back.webp", "models": ["drop-hoodies/on-body/restyled/zip-blue-woman.webp", "drop-hoodies/on-body/restyled/zip-blue-man.webp"]}, {"name": "Pink", "color": "#DEA9B5", "tile": "#E6DAC6", "img": "drop-hoodies/zip-pink-front.webp", "back": "drop-hoodies/zip-pink-back.webp", "models": ["drop-hoodies/on-body/restyled/zip-pink-woman.webp", "drop-hoodies/on-body/restyled/zip-pink-man.webp"]}]},
  ],
  categories: [
    { name: 'Tees', fill: '#E4D6C0', img: 'category-tees.webp' },
    { name: 'Hoodies', fill: '#CFC3B0', img: 'category-hoodies.webp' },
    { name: 'Bottoms', fill: '#D6C6B0', img: 'img/bottoms-category.jpg' },
    { name: 'Basics', fill: '#EADFC9', img: 'category-basics.webp' },
  ],
  sizes: ['XS','S','M','L','XL','XXL'],
};
// Back-compat: expose first color's image + tile as product-level img/fill for cards.
window.NCL_DATA.products.forEach((p) => {
  const recentHoodie = p.fromDrop && p.cat === 'Hoodies';
  if (!recentHoodie && /^(new|best seller)$/i.test(p.badge || '')) p.badge = '';
  p.img = p.colors[0].img;
  p.fill = p.colors[0].tile;
});

})();

;(()=>{
// Nonchalant storefront — catalog store with admin overrides + GitHub publish.
// Keeps a pristine base catalog, layers editable overrides on top, and can
// publish overrides (+ uploaded photos) to a GitHub Pages repo.
(function () {
  const LS_OV = 'ncl-overrides';
  const LS_TOKEN = 'ncl-gh-token';
  const LS_REPO = 'ncl-gh-repo';
  const LS_SNAP = 'ncl-pub-snapshot';
  const DEFAULT_TILE = '#E6DAC6';

  const BASE = JSON.parse(JSON.stringify(window.NCL_DATA.products));
  const CAT_BASE = JSON.parse(JSON.stringify(window.NCL_DATA.categories || []));
  window.NCL_BASE = BASE;
  window.NCL_CAT_BASE = CAT_BASE;

  function loadOverrides() {
    try { return JSON.parse(localStorage.getItem(LS_OV)) || {}; } catch (e) { return {}; }
  }
  function saveOverrides(ov) {
    try { localStorage.setItem(LS_OV, JSON.stringify(ov)); } catch (e) {}
  }
  function getSnap() { try { return localStorage.getItem(LS_SNAP) || ''; } catch (e) { return ''; } }
  function setSnap(s) { try { localStorage.setItem(LS_SNAP, s); } catch (e) {} }

  function normalize(p) {
    if (!p.colors || !p.colors.length) p.colors = [{ color: '#CFC3B0', name: 'Default', tile: DEFAULT_TILE, img: '' }];
    p.colors.forEach(function (c) { c.tile = DEFAULT_TILE; });
    p.img = p.colors[0].img;
    p.fill = p.colors[0].tile;
    // Guarantee a currency symbol: bare numbers like "40" render as "$40".
    if (p.price != null) {
      var pr = String(p.price).trim();
      if (pr && /\d/.test(pr) && !/^[$£€¥]/.test(pr)) pr = '$' + pr;
      p.price = pr;
    }
    return p;
  }

  function build(includeHidden) {
    const ov = window.NCL_OVERRIDES || {};
    let list = BASE.map(function (b) {
      const o = ov[b.id];
      const p = JSON.parse(JSON.stringify(b));
      if (o) {
        ['name', 'price', 'cat', 'tag', 'isNew', 'badge', 'hidden'].forEach(function (k) {
          if (o[k] !== undefined) p[k] = o[k];
        });
        if (o.colors) p.colors = JSON.parse(JSON.stringify(o.colors));
      }
      return p;
    });
    (ov._new || []).forEach(function (n) { list.push(JSON.parse(JSON.stringify(n))); });
    list = list.filter(function (p) { return !(ov[p.id] && ov[p.id].deleted); });
    // Pin the World Tee to its correct name/price, overriding any stale published
    // products.json / cached override (by id AND name, so a re-added or renamed
    // duplicate can't revert it to $1).
    list.forEach(function (p) {
      var isWorldTee = p.id === 1 || (p.name && /world\s*tee|world\s*without\s*non/i.test(p.name));
      if (isWorldTee) { p.name = 'The World Tee'; p.price = '$48'; }
    });
    if (ov._order && ov._order.length) {
      const pos = {}; ov._order.forEach(function (id, i) { pos[id] = i; });
      list.sort(function (a, b) { return (pos[a.id] ?? 999) - (pos[b.id] ?? 999); });
    }
    list = list.map(normalize);
    list.forEach(p=>{p.isNew=!!p.fromDrop && p.cat==='Hoodies'; if(p.isNew)p.badge='New';else if(/^(new|best seller)$/i.test(p.badge||''))p.badge='';});
    list.forEach(function (p) { if (!p.models && /asl|long\s*sleeve|longsleeve/i.test(p.name || '')) p.models = ['img/model-asl-1.jpg','img/model-asl-2.jpg','img/model-asl-3.jpg','img/model-asl-4.jpg']; });
    return includeHidden ? list : list.filter(function (p) { return !p.hidden; });
  }

  function buildCats() {
    const cov = (window.NCL_OVERRIDES || {})._cats || {};
    return CAT_BASE.map(function (c) {
      return cov[c.name] ? Object.assign({}, c, { img: cov[c.name] }) : c;
    });
  }

  function refresh() {
    window.NCL_DATA.categories = buildCats();
    window.NCL_DATA.products = build(false);
    window.NCL_ALL = build(true);
    window.dispatchEvent(new Event('ncl-change'));
  }

  // Adopt published products.json when this browser has no unpublished local edits.
  function init() {
    window.NCL_OVERRIDES = loadOverrides();
    if (!Object.keys(window.NCL_OVERRIDES).length) {
      window.NCL_OVERRIDES = {
  "1": {
    "name": "The World Tee",
    "price": "$48",
    "cat": "Tees",
    "tag": "",
    "isNew": true,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "color": "#ffffff",
        "name": "Bone",
        "tile": "#E6DAC6",
        "img": "admin-img/1-0.png"
      }
    ]
  },
  "3": {
    "name": "Love NON Tee",
    "price": "$58",
    "cat": "Tees",
    "tag": "",
    "isNew": true,
    "badge": "Best seller",
    "hidden": false,
    "colors": [
      {
        "name": "Bone",
        "color": "#ffffff",
        "tile": "#E6DAC6",
        "img": "admin-img/3-0.png"
      }
    ]
  },
  "4": {
    "name": "Short Boy Tee",
    "price": "$58",
    "cat": "Tees",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "color": "#af9f87",
        "name": "Sand",
        "tile": "#E6DAC6",
        "img": "admin-img/4-0.png"
      },
      {
        "color": "#B7B7B7",
        "name": "Grey",
        "tile": "#E6DAC6",
        "img": "admin-img/4-1.png"
      },
      {
        "color": "#3C3A38",
        "name": "Charcoal",
        "tile": "#E6DAC6",
        "img": "admin-img/4-2.png"
      }
    ]
  },
  "5": {
    "name": "Sketch em’ Hoodie \"pull-over\"",
    "price": "$78",
    "cat": "Hoodies",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "name": "Light Oat",
        "color": "#faf7f2",
        "tile": "#E6DAC6",
        "img": "admin-img/5-0.png"
      }
    ]
  },
  "6": {
    "name": "Vεtmɑ̃  Hoodie \"zip-up\"",
    "price": "$78",
    "cat": "Hoodies",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": true,
    "colors": [
      {
        "color": "#e7e8ec",
        "name": "Ash",
        "tile": "#E6DAC6",
        "img": "admin-img/6-0.png"
      },
      {
        "color": "#544139",
        "name": "Brown",
        "tile": "#E6DAC6",
        "img": "admin-img/6-1.png"
      },
      {
        "color": "#1A1613",
        "name": "Onyx",
        "tile": "#E6DAC6",
        "img": "admin-img/6-2.png"
      }
    ]
  },
  "7": {
    "name": "Retro Sweatshirt",
    "price": "$68",
    "cat": "Basics",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "color": "#E7E7E7",
        "name": "Ash",
        "tile": "#E6DAC6",
        "img": "admin-img/7-0.png"
      }
    ]
  },
  "8": {
    "name": "O.G. Sweatpants",
    "price": "$68",
    "cat": "Bottoms",
    "tag": "",
    "isNew": false,
    "badge": "Best seller",
    "hidden": false,
    "colors": [
      {
        "color": "#e0dbc9",
        "name": "Oat",
        "tile": "#E6DAC6",
        "img": "admin-img/8-0.png"
      },
      {
        "color": "#dadada",
        "name": "Ash",
        "tile": "#E6DAC6",
        "img": "admin-img/8-1.png"
      }
    ]
  },
  "_order": [
    1,
    3,
    4,
    5,
    6,
    7,
    8,
    "custom-1784768577614",
    "custom-1784768729323",
    "custom-1784768799561"
  ],
  "_new": [
    {
      "id": "custom-1784768577614",
      "__new": true,
      "name": "ASL Longsleeve Tee",
      "price": "$54",
      "cat": "Tees",
      "tag": "",
      "isNew": true,
      "badge": "",
      "hidden": false,
      "colors": [
        {
          "name": "Onyx",
          "color": "#383838",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768577614-0.png",
          "back": "admin-img/custom-1784768577614-0-back.png"
        },
        {
          "name": "Bone",
          "color": "#ebebeb",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768577614-1.png",
          "back": "admin-img/custom-1784768577614-1-back.png"
        },
        {
          "name": "Light Charcoal",
          "color": "#5b5d5d",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768577614-2.png",
          "back": "admin-img/custom-1784768577614-2-back.png"
        }
      ]
    },
    {
      "id": "custom-1784768729323",
      "__new": true,
      "name": "Athletics Hoodie \"zip-up\"",
      "price": "$78",
      "cat": "Hoodies",
      "tag": "",
      "isNew": false,
      "badge": "",
      "hidden": false,
      "colors": [
        {
          "name": "Olive",
          "color": "#414a34",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768729323-0.png"
        }
      ]
    },
    {
      "id": "custom-1784768799561",
      "__new": true,
      "name": "Retro Sweatpants",
      "price": "$68",
      "cat": "Bottoms",
      "tag": "",
      "isNew": true,
      "badge": "",
      "hidden": false,
      "colors": [
        {
          "name": "Charcoal",
          "color": "#5b5d5e",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768799561-0.png"
        },
        {
          "name": "Ash",
          "color": "#dddddd",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768799561-1.png"
        },
        {
          "name": "Oat",
          "color": "#ebdbc8",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768799561-2.png"
        }
      ]
    }
  ]
}
;
      setSnap(JSON.stringify(window.NCL_OVERRIDES)); saveOverrides(window.NCL_OVERRIDES);
    }
    refresh();
    fetch('products.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (remote) {
        if (!remote) return;
        const localStr = JSON.stringify(window.NCL_OVERRIDES || {});
        const inSync = localStr === '{}' || localStr === getSnap() || localStr === JSON.stringify({
  "1": {
    "name": "The World Tee",
    "price": "$48",
    "cat": "Tees",
    "tag": "",
    "isNew": true,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "color": "#ffffff",
        "name": "Bone",
        "tile": "#E6DAC6",
        "img": "admin-img/1-0.png"
      }
    ]
  },
  "3": {
    "name": "Love NON Tee",
    "price": "$58",
    "cat": "Tees",
    "tag": "",
    "isNew": true,
    "badge": "Best seller",
    "hidden": false,
    "colors": [
      {
        "name": "Bone",
        "color": "#ffffff",
        "tile": "#E6DAC6",
        "img": "admin-img/3-0.png"
      }
    ]
  },
  "4": {
    "name": "Short Boy Tee",
    "price": "$58",
    "cat": "Tees",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "color": "#af9f87",
        "name": "Sand",
        "tile": "#E6DAC6",
        "img": "admin-img/4-0.png"
      },
      {
        "color": "#B7B7B7",
        "name": "Grey",
        "tile": "#E6DAC6",
        "img": "admin-img/4-1.png"
      },
      {
        "color": "#3C3A38",
        "name": "Charcoal",
        "tile": "#E6DAC6",
        "img": "admin-img/4-2.png"
      }
    ]
  },
  "5": {
    "name": "Sketch em’ Hoodie \"pull-over\"",
    "price": "$78",
    "cat": "Hoodies",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "name": "Light Oat",
        "color": "#faf7f2",
        "tile": "#E6DAC6",
        "img": "admin-img/5-0.png"
      }
    ]
  },
  "6": {
    "name": "Vεtmɑ̃  Hoodie \"zip-up\"",
    "price": "$78",
    "cat": "Hoodies",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": true,
    "colors": [
      {
        "color": "#e7e8ec",
        "name": "Ash",
        "tile": "#E6DAC6",
        "img": "admin-img/6-0.png"
      },
      {
        "color": "#544139",
        "name": "Brown",
        "tile": "#E6DAC6",
        "img": "admin-img/6-1.png"
      },
      {
        "color": "#1A1613",
        "name": "Onyx",
        "tile": "#E6DAC6",
        "img": "admin-img/6-2.png"
      }
    ]
  },
  "7": {
    "name": "Retro Sweatshirt",
    "price": "$68",
    "cat": "Basics",
    "tag": "",
    "isNew": false,
    "badge": "",
    "hidden": false,
    "colors": [
      {
        "color": "#E7E7E7",
        "name": "Ash",
        "tile": "#E6DAC6",
        "img": "admin-img/7-0.png"
      }
    ]
  },
  "8": {
    "name": "O.G. Sweatpants",
    "price": "$68",
    "cat": "Bottoms",
    "tag": "",
    "isNew": false,
    "badge": "Best seller",
    "hidden": false,
    "colors": [
      {
        "color": "#e0dbc9",
        "name": "Oat",
        "tile": "#E6DAC6",
        "img": "admin-img/8-0.png"
      },
      {
        "color": "#dadada",
        "name": "Ash",
        "tile": "#E6DAC6",
        "img": "admin-img/8-1.png"
      }
    ]
  },
  "_order": [
    1,
    3,
    4,
    5,
    6,
    7,
    8,
    "custom-1784768577614",
    "custom-1784768729323",
    "custom-1784768799561"
  ],
  "_new": [
    {
      "id": "custom-1784768577614",
      "__new": true,
      "name": "ASL Longsleeve Tee",
      "price": "$54",
      "cat": "Tees",
      "tag": "",
      "isNew": true,
      "badge": "",
      "hidden": false,
      "colors": [
        {
          "name": "Onyx",
          "color": "#383838",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768577614-0.png",
          "back": "admin-img/custom-1784768577614-0-back.png"
        },
        {
          "name": "Bone",
          "color": "#ebebeb",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768577614-1.png",
          "back": "admin-img/custom-1784768577614-1-back.png"
        },
        {
          "name": "Light Charcoal",
          "color": "#5b5d5d",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768577614-2.png",
          "back": "admin-img/custom-1784768577614-2-back.png"
        }
      ]
    },
    {
      "id": "custom-1784768729323",
      "__new": true,
      "name": "Athletics Hoodie \"zip-up\"",
      "price": "$78",
      "cat": "Hoodies",
      "tag": "",
      "isNew": false,
      "badge": "",
      "hidden": false,
      "colors": [
        {
          "name": "Olive",
          "color": "#414a34",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768729323-0.png"
        }
      ]
    },
    {
      "id": "custom-1784768799561",
      "__new": true,
      "name": "Retro Sweatpants",
      "price": "$68",
      "cat": "Bottoms",
      "tag": "",
      "isNew": true,
      "badge": "",
      "hidden": false,
      "colors": [
        {
          "name": "Charcoal",
          "color": "#5b5d5e",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768799561-0.png"
        },
        {
          "name": "Ash",
          "color": "#dddddd",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768799561-1.png"
        },
        {
          "name": "Oat",
          "color": "#ebdbc8",
          "tile": "#E6DAC6",
          "img": "admin-img/custom-1784768799561-2.png"
        }
      ]
    }
  ]
}
);
        if (inSync && JSON.stringify(remote) !== localStr) {
          window.NCL_OVERRIDES = remote;
          saveOverrides(remote);
          setSnap(JSON.stringify(remote));
          refresh();
        }
      })
      .catch(function () {});
  }

  // Accept "user/repo", full github.com URLs, trailing .git or slashes.
  function normalizeRepo(r) {
    return (r || '').trim()
      .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
      .replace(/\.git$/i, '')
      .replace(/\/+$/, '');
  }

  function publish(repo, token, onStatus) {
    repo = normalizeRepo(repo); token = (token || '').trim();
    if (!repo || !token) { onStatus('Enter repo + token first'); return Promise.reject(); }
    if (!/^[^\/]+\/[^\/]+$/.test(repo)) { onStatus('Repo must look like: user/repo (e.g. terrellg1/desktop-mobile-non-store)'); return Promise.reject(); }
    try { localStorage.setItem(LS_REPO, repo); localStorage.setItem(LS_TOKEN, token); } catch (e) {}
    const HDRS = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
    const api = 'https://api.github.com/repos/' + repo + '/contents/';
    const ov = JSON.parse(JSON.stringify(window.NCL_OVERRIDES || {}));
    const files = [];
    function scan(id, obj) {
      (obj.colors || []).forEach(function (c, i) {
        if (c.img && c.img.indexOf('data:') === 0) files.push({ path: 'admin-img/' + id + '-' + i + '.png', c: c, key: 'img' });
        if (c.back && c.back.indexOf('data:') === 0) files.push({ path: 'admin-img/' + id + '-' + i + '-back.png', c: c, key: 'back' });
      });
    }
    Object.keys(ov).forEach(function (k) { if (k[0] !== '_' && ov[k]) scan(k, ov[k]); });
    if (ov._cats) Object.keys(ov._cats).forEach(function (n) {
      if (ov._cats[n] && ov._cats[n].indexOf('data:') === 0) files.push({ path: 'admin-img/cat-' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg', c: ov._cats, key: n });
    });
    (ov._new || []).forEach(function (n) { scan(n.id, n); });

    function putFile(path, b64) {
      const url = api + path;
      return fetch(url, { headers: HDRS })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          const body = { message: 'Admin: ' + path, content: b64 };
          if (j && j.sha) body.sha = j.sha;
          return fetch(url, { method: 'PUT', headers: Object.assign({ 'Content-Type': 'application/json' }, HDRS), body: JSON.stringify(body) });
        })
        .then(function (r) {
          if (r.ok) return r;
          return r.json().catch(function () { return {}; }).then(function (j) { throw new Error((j && j.message ? j.message : 'HTTP ' + r.status) + ' — ' + path); });
        });
    }

    onStatus('Checking access…');
    return fetch('https://api.github.com/repos/' + repo, { headers: HDRS })
      .then(function (r) {
        if (r.status === 401) throw new Error('Token invalid or expired. Generate a new fine-grained token (github.com → Settings → Developer settings).');
        if (r.status === 403 || r.status === 404) throw new Error("Token can't access " + repo + '. Edit the token: Repository access → “Only select repositories” → pick it, and Permissions → Contents → Read and write.');
        if (!r.ok) throw new Error('GitHub error HTTP ' + r.status);
        return r.json();
      })
      .then(function (meta) {
        if (meta && meta.permissions && meta.permissions.push === false) {
          throw new Error('Token is read-only for ' + repo + '. Set Permissions → Contents → Read and write.');
        }
        let chain = Promise.resolve(), done = 0;
        files.forEach(function (f) {
          chain = chain.then(function () {
            done++; onStatus('Uploading photo ' + done + '/' + files.length + '…');
            return putFile(f.path, f.c[f.key].split(',')[1]).then(function () { f.c[f.key] = f.path; });
          });
        });
        return chain;
      })
      .then(function () {
        onStatus('Saving product data…');
        return putFile('products.json', btoa(unescape(encodeURIComponent(JSON.stringify(ov, null, 2)))));
      })
      .then(function () {
        // Local copy now matches what was published (photos as repo paths, not data URIs).
        window.NCL_OVERRIDES = ov;
        saveOverrides(ov);
        setSnap(JSON.stringify(ov));
        refresh();
        onStatus('Published ✓ — live in ~1 min (hard-refresh your site)');
      })
      .catch(function (err) {
        onStatus('Failed — ' + ((err && err.message) || 'network error'));
        throw err;
      });
  }

  window.NCL_STORE = {
    loadOverrides: loadOverrides,
    saveOverrides: function (ov) { window.NCL_OVERRIDES = ov; saveOverrides(ov); refresh(); },
    getOverrides: function () { return window.NCL_OVERRIDES || {}; },
    build: build,
    buildCats: buildCats,
    setCatImg: function (name, dataUri) {
      const ov = window.NCL_OVERRIDES || {};
      ov._cats = Object.assign({}, ov._cats);
      if (dataUri) ov._cats[name] = dataUri; else delete ov._cats[name];
      window.NCL_STORE.saveOverrides(ov);
    },
    refresh: refresh,
    publish: publish,
    savedRepo: function () { try { return localStorage.getItem(LS_REPO) || ''; } catch (e) { return ''; } },
    savedToken: function () { try { return localStorage.getItem(LS_TOKEN) || ''; } catch (e) { return ''; } },
    resetAll: function () { try { localStorage.removeItem(LS_OV); localStorage.removeItem(LS_SNAP); } catch (e) {} window.NCL_OVERRIDES = {}; refresh(); },
  };
  init();
})();

})();

;(()=>{
// Shared icons + placeholder for the Nonchalant web kit. Attaches to window.
const NclIcon = {
  search: (p) => (<svg width={p?.s||20} height={p?.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>),
  user:   (p) => (<svg width={p?.s||20} height={p?.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>),
  bag:    (p) => (<svg width={p?.s||20} height={p?.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>),
  heart:  (p) => (<svg width={p?.s||20} height={p?.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20s-7-4.4-7-9.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 2.5C19 15.6 12 20 12 20Z"/></svg>),
  close:  (p) => (<svg width={p?.s||20} height={p?.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 6l12 12M18 6 6 18"/></svg>),
  chevron:(p) => (<svg width={p?.s||18} height={p?.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m9 6 6 6-6 6"/></svg>),
  menu:   (p) => (<svg width={p?.s||20} height={p?.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 7h16M4 12h16M4 17h16"/></svg>),
  minus:  (p) => (<svg width={p?.s||16} height={p?.s||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14"/></svg>),
  plus:   (p) => (<svg width={p?.s||16} height={p?.s||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg>),
  non:    (p) => (<img src={window.IMG('img/non-figure.svg')} alt="" style={{ height: p?.s || 30, width: 'auto', display: 'block' }} />),
};

// Placeholder image tile — warm neutral fill standing in for photography.
function Ph({ fill, label, ratio = '1 / 1', style }) {
  return (
    <div style={{
      width: '100%', aspectRatio: ratio, background: fill || 'var(--n-200)',
      position: 'relative', overflow: 'hidden', ...style,
    }}>
      {label && <span style={{
        position: 'absolute', bottom: 12, left: 14, font: 'var(--text-eyebrow)',
        letterSpacing: '.16em', textTransform: 'uppercase', fontSize: 10,
        color: 'rgba(255,255,255,.7)',
      }}>{label}</span>}
    </div>
  );
}

Object.assign(window, { NclIcon, Ph });

// Viewport hook — inline styles can't do media queries, so components branch on this.
function useViewport() {
  const get = () => (typeof window !== 'undefined' ? (window.__NCL_W || window.innerWidth) : 1200);
  const [w, setW] = React.useState(get);
  React.useEffect(() => {
    let raf;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setW(get())); };
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return w;
}
function useIsMobile(bp) { return useViewport() <= (bp || 760); }
Object.assign(window, { useViewport, useIsMobile });

// The NON shrug — masked so it paints in any brand color as a crisp vector.
// Used as brand texture across the site (nav icon, empty states, hero, footer).
function Figure({ color = 'var(--n-900)', title, style }) {
  const src = (window.IMG ? window.IMG('img/non-figure.svg') : 'img/non-figure.svg');
  const mask = {
    WebkitMaskImage: 'url("' + src + '")', maskImage: 'url("' + src + '")',
    WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center', maskPosition: 'center',
    WebkitMaskSize: 'contain', maskSize: 'contain',
  };
  return (
    <div role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}
      style={{ backgroundColor: color, display: 'inline-block', ...mask, ...style }} />
  );
}
Object.assign(window, { Figure });

// Store backend (Cloudflare Worker) — used for both Stripe checkout and email signups.
window.NCL_API = 'https://silent-grass-bca1.terrell-greene15.workers.dev';

// Pinterest event helper — every fire gets a unique event_id for dedupe.
window.pin = function (event, data) {
  try {
    if (window.pintrk) {
      pintrk('track', event, Object.assign({ event_id: 'ev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) }, data || {}));
    }
  } catch (e) {}
};

// $2-shipping welcome perk (30 days) — granted when a visitor joins rewards via the popup.
(function () {
  const UNTIL = 'ncl-ship-perk-until', EMAIL = 'ncl-email';
  window.NCLPerk = {
    until() { try { return parseInt(localStorage.getItem(UNTIL), 10) || 0; } catch (e) { return 0; } },
    active() { return this.until() > Date.now(); },
    daysLeft() { const d = Math.ceil((this.until() - Date.now()) / 86400000); return d > 0 ? d : 0; },
    email() { try { return localStorage.getItem(EMAIL) || ''; } catch (e) { return ''; } },
    activate(email) {
      const until = Date.now() + 30 * 86400000;
      try { localStorage.setItem(UNTIL, String(until)); if (email) localStorage.setItem(EMAIL, email); } catch (e) {}
      // Persist the signup server-side (fire-and-forget; never blocks the perk).
      if (email && window.NCL_API) {
        try {
          fetch(window.NCL_API, {
            method: 'POST', keepalive: true,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'signup', email: email, source: 'welcome-popup' }),
          }).catch(function () {});
        } catch (e) {}
      }
      try { window.dispatchEvent(new Event('ncl-perk')); } catch (e) {}
      return until;
    },
  };
})();

// Product shot — a garment cutout centered on a warm fill tile.
function Shot({ img, fill, ratio = '1 / 1', pad = '8%', style }) {
  return (
    <div style={{
      width: '100%', aspectRatio: ratio,
      background: `radial-gradient(120% 120% at 50% 30%, ${fill || 'var(--n-200)'}, color-mix(in oklab, ${fill || 'var(--n-200)'} 72%, #8a7458))`,
      position: 'relative', overflow: 'hidden', ...style,
    }}>
      {img ? <img key={window.IMG(img)} src={window.IMG(img)} alt="" loading="lazy" style={{
        position: 'absolute', inset: pad, width: `calc(100% - ${pad} * 2)`, height: `calc(100% - ${pad} * 2)`,
        objectFit: 'contain', filter: 'drop-shadow(0 18px 26px rgba(38,30,22,.22))',
        animation: 'nclImgIn .35s var(--ease-standard, ease)',
      }} /> : null}
    </div>
  );
}
Object.assign(window, { Shot });

})();

;(()=>{
// Nav + announcement bar + footer for the Nonchalant web kit.
const { IconButton } = window.NonchalantDesignSystem_440cc0;

function Announcement() {
  return (
    <div style={{ background: 'var(--n-900)', color: 'var(--n-50)', textAlign: 'center', padding: '9px 16px',
      font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase' }}>
      Free shipping on orders over $75
    </div>
  );
}

function Nav({ onNav, onCart, cartCount, active }) {
  const { nav } = window.NCL_DATA;
  const mobile = window.useIsMobile(1160);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [q, setQ] = React.useState('');
  const query = q.trim().toLowerCase();
  const results = query ? (window.NCL_DATA.products || []).filter((p) => p.name.toLowerCase().includes(query)) : [];
  const close = () => { setSearchOpen(false); setQ(''); };
  React.useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);
  React.useEffect(() => { if (!mobile) setMenuOpen(false); }, [mobile]);

  const iconBtn = { background: 'none', border: 'none', cursor: 'pointer', width: 42, height: 42, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: 0, color: 'var(--n-900)' };
  const go = (page, arg) => { onNav(page, arg); setMenuOpen(false); };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 20, background: 'var(--surface-page)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: mobile ? '0 16px' : '0 40px', height: mobile ? 58 : 68 }}>
        {mobile ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, justifySelf: 'start', marginLeft: -8 }}>
            <button aria-label="Menu" onClick={() => setMenuOpen(true)} style={{ ...iconBtn }}><NclIcon.menu s={22} /></button>
            <IconButton variant="ghost" aria-label="Search" onClick={() => setSearchOpen(true)}><NclIcon.search /></IconButton>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, justifySelf: 'start' }}>
            <IconButton variant="ghost" aria-label="Search" onClick={() => setSearchOpen(true)} style={{ marginLeft: -8 }}><NclIcon.search /></IconButton>
            <nav style={{ display: 'flex', gap: 26 }}>
              {nav.map((n) => (
                <button key={n} onClick={() => onNav('collection', n)} style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: '6px 0',
                  font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase',
                  color: n === 'Sale' ? 'var(--sienna)' : (active === n ? 'var(--n-900)' : 'var(--n-600)'),
                  borderBottom: active === n ? '1px solid var(--n-900)' : '1px solid transparent',
                }}>{n === 'All' ? 'Shop all' : n}</button>
              ))}
              <a href="/studio/" style={{ padding: '6px 0', font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--n-900)', textDecoration: 'none' }}>Studio</a>
            </nav>
          </div>
        )}
        <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          <img src={window.IMG('img/logo-black.png')} alt="Nonchalant" style={{ height: mobile ? 18 : 22, display: 'block' }} />
        </button>
        <div style={{ display: 'flex', gap: 2, justifyContent: 'flex-end', alignItems: 'center' }}>
          <button onClick={() => onNav('rewards')} aria-label="Rewards" style={{ ...iconBtn }}>
            <img src={window.IMG('img/non-badge.png')} alt="" style={{ width: 28, height: 28, display: 'block', opacity: active === 'rewards' ? 1 : 0.82 }} />
          </button>
          <button onClick={onCart} aria-label="Bag" style={{ ...iconBtn, position: 'relative' }}>
            <NclIcon.bag />
            {cartCount > 0 && <span style={{ position: 'absolute', top: 6, right: 4, minWidth: 16, height: 16, padding: '0 4px', borderRadius: 999, background: 'var(--n-900)', color: 'var(--n-50)', fontSize: 10, fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile slide-in menu */}
      {mobile && (
        <div onClick={() => setMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(26,22,19,.4)', opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none', transition: 'opacity var(--dur-base) var(--ease-standard)' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '82%', maxWidth: 330, background: 'var(--surface-page)', boxShadow: 'var(--shadow-lg)', transform: menuOpen ? 'translateX(0)' : 'translateX(-100%)', transition: 'transform var(--dur-slow) var(--ease-out)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
              <img src={window.IMG('img/logo-black.png')} alt="Nonchalant" style={{ height: 18, display: 'block' }} />
              <button aria-label="Close menu" onClick={() => setMenuOpen(false)} style={{ ...iconBtn, width: 36, height: 36 }}><NclIcon.close /></button>
            </div>
            <nav style={{ display: 'flex', flexDirection: 'column', padding: '10px 12px', flex: 1 }}>
              {nav.map((n) => (
                <button key={n} onClick={() => go('collection', n)} style={{
                  background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: '15px 12px',
                  font: 'var(--text-h3)', fontSize: 22, color: n === 'Sale' ? 'var(--sienna)' : 'var(--n-900)',
                  borderBottom: '1px solid var(--border-subtle)',
                }}>{n === 'All' ? 'Shop all' : n === 'New' ? 'New arrivals' : n}</button>
              ))}
              <a href="/studio/" style={{ padding: '15px 12px', font: 'var(--text-h3)', fontSize: 22, color: 'var(--n-900)', textDecoration: 'none', borderBottom: '1px solid var(--border-subtle)' }}>Studio</a>
              <button onClick={() => go('rewards')} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: '15px 12px', font: 'var(--text-h3)', fontSize: 22, color: active === 'rewards' ? 'var(--sienna)' : 'var(--n-900)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Figure color="currentColor" style={{ width: 22, height: 22 }} /> Rewards
              </button>
            </nav>
            <div style={{ position: 'relative', overflow: 'hidden', padding: '22px 20px', borderTop: '1px solid var(--border-subtle)' }}>
              <Figure color="var(--clay)" style={{ position: 'absolute', right: -14, bottom: -20, width: 96, height: 132, opacity: .5 }} />
              <div style={{ font: 'var(--text-body-sm)', color: 'var(--n-500)', maxWidth: 190, position: 'relative' }}>effortless, on purpose.</div>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div onClick={close} style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,19,.35)', zIndex: 80 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560, margin: mobile ? '76px 14px 0' : '110px auto 0', background: 'var(--surface-page)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--n-700)' }}>
              <NclIcon.search />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') close(); else if (e.key === 'Enter' && q.trim()) { window.pin && window.pin('search', { search_query: q.trim() }); } }} placeholder="Search products…" style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'none', font: 'var(--text-body)', color: 'var(--n-900)' }} />
              <button onClick={close} aria-label="Close search" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--n-600)', display: 'flex' }}><NclIcon.close /></button>
            </div>
            {query && (
              <div style={{ marginTop: 14, borderTop: '1px solid var(--border-subtle)', maxHeight: 340, overflowY: 'auto' }}>
                {results.length === 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 2px' }}>
                    <Figure color="var(--n-300)" style={{ width: 34, height: 46, flexShrink: 0 }} />
                    <p style={{ font: 'var(--text-body-sm)', color: 'var(--n-500)', margin: 0 }}>Nothing by that name. non’s not fussed — try another?</p>
                  </div>
                )}
                {results.map((p) => (
                  <button key={p.id} onClick={() => { close(); onNav('product', p); }} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '10px 2px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'left' }}>
                    <Shot img={p.img} fill={p.fill} style={{ width: 44, borderRadius: 'var(--radius-xs)', flexShrink: 0 }} />
                    <span style={{ flex: 1, font: 'var(--text-body-sm)', color: 'var(--n-900)' }}>{p.name}</span>
                    <span style={{ font: 'var(--text-body-sm)', color: 'var(--n-600)' }}>{p.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function Footer({ onNav }) {
  const mobile = window.useIsMobile(760);
  const [legal, setLegal] = React.useState(null);
  const shop = ['All', 'New', 'Tees', 'Hoodies', 'Bottoms', 'Basics', 'Sale'];
  const LEGAL = {
    Privacy: 'We collect only what an order needs — your name, address, email and payment details (cards are processed securely by Stripe; we never see your number). Your email is used for order updates, and for the occasional drop only if you opt in. We don’t sell your data. To see or delete what we hold, email help@non-chalant.com.',
    Terms: 'Prices and availability can change without notice. Orders ship once payment clears, and risk passes to you on delivery. Unworn items with tags can be returned within 30 days — the steps are in your confirmation email. Placing an order means you accept these terms.',
    Accessibility: 'non. should be usable by everyone. We aim for WCAG 2.1 AA — keyboard navigation, legible contrast, and alt text throughout. If anything gets in your way, email help@non-chalant.com and we’ll fix it and help you finish your order.',
  };
  const linkStyle = { font: 'var(--text-body-sm)', color: 'var(--n-400)', textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' };
  return (
    <footer style={{ position: 'relative', overflow: 'hidden', background: 'var(--n-900)', color: 'var(--n-300)', padding: mobile ? '44px 20px 32px' : '64px 40px 40px' }}>
      <Figure color="rgba(255,255,255,.05)" style={{ position: 'absolute', right: mobile ? -30 : 40, bottom: -40, width: mobile ? 200 : 300, height: mobile ? 276 : 414, pointerEvents: 'none' }} />

      {/* For your safety — the trust band */}
      <div style={{ position: 'relative', marginBottom: mobile ? 40 : 56, paddingBottom: mobile ? 36 : 48, borderBottom: '1px solid var(--n-800)' }}>
        <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--fawn)', marginBottom: 16 }}>For your safety</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mobile ? 25 : 34, lineHeight: 1.1, letterSpacing: '-.01em', color: 'var(--n-50)', margin: '0 0 8px', maxWidth: 680, textWrap: 'balance' }}>Shop without a second thought.</h3>
        <p style={{ font: 'var(--text-body)', color: 'var(--n-400)', margin: '0 0 32px', maxWidth: 560, textWrap: 'pretty' }}>Your details are yours — full stop. We built this to be safe to shop, not to mine you for data. Here’s exactly what that means.</p>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: mobile ? 24 : 36 }}>
          {[
            [(<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10.5" width="16" height="10" rx="2.2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>), 'Encrypted, always', 'Every page loads over secure HTTPS. That padlock in your browser means what you send stays strictly between you and us.'],
            [(<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z"/><path d="M4 4l16 16"/></svg>), 'Never sold, never hoarded', 'We keep only what your order actually needs, and we never sell it to anyone. Want it wiped? One email and it’s gone.'],
            [(<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3 9.5h18"/><path d="M7 14.5h4"/></svg>), 'Payments sealed by Stripe', 'Card details go straight to Stripe, the same processor trusted by millions of stores. They never touch our site — we literally can’t see your number.'],
          ].map((it, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: 999, background: 'rgba(216,185,155,.12)', border: '1px solid rgba(216,185,155,.24)', color: 'var(--fawn)', flexShrink: 0 }}>{it[0]}</span>
              <div style={{ font: 'var(--text-body)', fontWeight: 600, color: 'var(--n-50)' }}>{it[1]}</div>
              <p style={{ font: 'var(--text-body-sm)', color: 'var(--n-400)', margin: 0, lineHeight: 1.6, textWrap: 'pretty' }}>{it[2]}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: mobile ? '1fr 1fr' : '1.4fr 1fr 1fr', gap: mobile ? '32px 24px' : 40 }}>
        <div style={{ gridColumn: mobile ? '1 / -1' : 'auto' }}>
          <img src={window.IMG('img/logo-white.png')} alt="Nonchalant" style={{ height: 22, marginBottom: 18, display: 'block' }} />
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--n-400)', maxWidth: 240, lineHeight: 1.6 }}>
            effortless, on purpose. softness engineered to disappear.
          </p>
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--n-500)', maxWidth: 260, lineHeight: 1.6, marginTop: 14, fontStyle: 'italic' }}>
            Coded by hand — not the drag-and-drop template half the internet runs on. Yes, even that billion-dollar celebrity shapewear empire. This one’s actually ours.
          </p>
        </div>
        <div>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--n-100)', marginBottom: 16 }}>Shop</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {shop.map((c) => <button key={c} onClick={() => onNav('collection', c)} style={linkStyle}>{c === 'All' ? 'Shop all' : c === 'New' ? 'New arrivals' : c}</button>)}
          </div>
        </div>
        <div>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--n-100)', marginBottom: 16 }}>Help</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, font: 'var(--text-body-sm)', color: 'var(--n-400)' }}>
            <button onClick={() => onNav('rewards')} style={linkStyle}>Rewards</button>
            <a href="mailto:help@non-chalant.com" style={linkStyle}>help@non-chalant.com</a>
          </div>
        </div>
      </div>
      <div style={{ position: 'relative', marginTop: mobile ? 36 : 48, paddingTop: 24, borderTop: '1px solid var(--n-800)', display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', font: 'var(--text-caption)', color: 'var(--n-500)' }}>
        <span>© 2026 Nonchalant</span>
        <span style={{ display: 'flex', flexWrap: 'wrap', gap: 12, letterSpacing: '.1em', textTransform: 'uppercase' }}>
          {['Privacy', 'Terms', 'Accessibility'].map((t) => (
            <button key={t} onClick={() => setLegal(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--n-500)', font: 'inherit', letterSpacing: '.1em', textTransform: 'uppercase', padding: 0 }}>{t}</button>
          ))}
        </span>
      </div>

      {legal && (
        <div onClick={() => setLegal(null)} style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(20,16,12,.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: mobile ? 16 : 24 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', width: '100%', maxWidth: 520, maxHeight: '82vh', overflowY: 'auto', background: 'var(--surface-page)', color: 'var(--n-900)', borderRadius: 'var(--radius-lg)', padding: mobile ? '30px 24px' : '40px 44px', boxShadow: 'var(--shadow-lg)' }}>
            <button onClick={() => setLegal(null)} aria-label="Close" style={{ position: 'absolute', top: 16, right: 16, width: 34, height: 34, borderRadius: 999, border: 'none', cursor: 'pointer', background: 'var(--surface-sunken, #EDE6DA)', color: 'var(--n-700)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><NclIcon.close /></button>
            <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--sienna)', marginBottom: 12 }}>non. · {legal.toLowerCase()}</div>
            <h2 style={{ font: 'var(--text-h2)', fontSize: mobile ? 26 : 32, margin: '0 0 16px', color: 'var(--n-900)' }}>{legal}</h2>
            <p style={{ font: 'var(--text-body)', color: 'var(--n-700)', lineHeight: 1.65, margin: 0, textWrap: 'pretty' }}>{LEGAL[legal]}</p>
            <p style={{ font: 'var(--text-caption)', color: 'var(--n-500)', margin: '20px 0 0' }}>Last updated July 2026 · <a href="mailto:help@non-chalant.com" style={{ color: 'var(--sienna)' }}>help@non-chalant.com</a></p>
          </div>
        </div>
      )}
    </footer>
  );
}

Object.assign(window, { Announcement, Nav, Footer });

})();

;(()=>{
// Home screen for the Nonchalant web kit.
const { Button, ProductCard } = window.NonchalantDesignSystem_440cc0;

function Home({ onNav, onAdd }) {
  const { products, categories } = window.NCL_DATA;
  const mobile = window.useIsMobile(760);
  const tab = window.useIsMobile(1040);
  const recentHoodies = products.filter((p) => p.fromDrop && p.cat === 'Hoodies');
  const hotProducts = recentHoodies.map((p) => {
    if (p.id !== 'foreign-zip-up') return p;
    const pink = p.colors.find((c) => c.name === 'Pink');
    return pink ? { ...p, colors: [pink, ...p.colors.filter((c) => c !== pink)], img: pink.img, fill: pink.tile } : p;
  }).sort((a, b) => a.id === 'foreign-zip-up' ? -1 : b.id === 'foreign-zip-up' ? 1 : 0);
  const allowVideo = !navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType||'') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const videoRef = React.useRef(null);
  const [videoReady, setVideoReady] = React.useState(false);
  React.useEffect(() => { const v = videoRef.current; if (v) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } }, []);
  return (
    <div>
      {/* Hero — full-bleed autoplay video with the copy overlaid (RTA-style) */}
      <section style={{ position: 'relative', width: '100%', height: '100vh', minHeight: mobile ? 520 : 580, overflow: 'hidden', background: '#0E0B08 url(./drop-hoodies/hero-poster.webp) center / cover no-repeat' }}>
        {allowVideo && <video ref={videoRef} autoPlay muted loop playsInline poster="./drop-hoodies/hero-poster.webp" preload="metadata" aria-hidden="true"
          onCanPlay={() => setVideoReady(true)} onPlaying={() => { setVideoReady(true); if (!videoRef.current || videoRef.current.__pinned) return; videoRef.current.__pinned = true; window.pin && window.pin('watchvideo', { video_title: 'Nonchalant Hoodies & Zip-Ups' }); }} onLoadedData={() => setVideoReady(true)}
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: videoReady ? 1 : 0, transition: 'opacity .5s var(--ease-standard)' }}>
          <source src="./drop-hoodies/hero.mp4" type="video/mp4" />
        </video>}
        {/* legibility scrim */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(18,14,10,.34) 0%, rgba(18,14,10,0) 30%, rgba(18,14,10,.06) 55%, rgba(18,14,10,.78) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end' }}>
          <div style={{ width: '100%', maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 22px 38px' : '0 46px 58px', textAlign: mobile ? 'center' : 'left' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mobile ? 'clamp(36px, 10.5vw, 52px)' : 82, color: '#fff', margin: 0, lineHeight: .95, letterSpacing: '-.025em', textShadow: '0 2px 34px rgba(0,0,0,.42)' }}>New Hoodies &amp; Zip-Ups</h1>
            <div style={{ marginTop: mobile ? 22 : 30, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: mobile ? 'center' : 'flex-start' }}>
              <Button variant="primary" size="lg" onClick={() => onNav('collection', 'Hoodies')} style={{ background: '#fff', color: 'var(--n-900)', border: '1px solid #fff', boxShadow: '0 10px 30px rgba(0,0,0,.35)' }}>Shop Hoodies</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category rail */}
      <section style={{ background: '#14100D', padding: mobile ? '36px 20px 12px' : '56px 40px 24px' }}>
        <h2 style={{ font: 'var(--text-h2)', color: '#F4EFE8', margin: 0, marginBottom: mobile ? 18 : 26 }}>Shop by category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: mobile ? 12 : 16 }}>
          {categories.map((c) => (
            <button key={c.name} onClick={() => onNav('collection', c.name)} style={{ border: 'none', padding: 0, background: 'none', cursor: 'pointer', textAlign: 'left' }}>
              <Shot img={c.img} fill={c.fill} ratio="1 / 1" style={{ borderRadius: 'var(--radius-md)' }} />
              <div style={{ font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(244,239,232,.85)', marginTop: 12 }}>{c.name}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section style={{ background: 'var(--surface-page)', padding: mobile ? '28px 20px 12px' : '40px 40px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: mobile ? 20 : 28 }}>
          <h2 style={{ font: 'var(--text-h2)', fontSize: mobile ? 26 : undefined, margin: 0, color: 'var(--n-900)' }}>Hot right now</h2>
          <button onClick={() => onNav('collection', 'Hoodies')} style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--n-600)' }}>View all →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : (tab ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)'), gap: mobile ? '22px 14px' : '28px 24px' }}>
          {hotProducts.map((p) => (
            <ProductCard key={p.id} name={p.name} price={p.price} badge={p.badge} swatchColor={p.fill} colors={p.colors}
              image={<Shot img={p.img} fill={p.fill} />}
              onClick={() => onNav('product', p)} />
          ))}
        </div>
      </section>

      {/* Rewards band */}
      <section style={{ padding: mobile ? '0 20px' : '0 40px', margin: mobile ? '44px 0 8px' : '64px 0 8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.2fr 1fr', gap: mobile ? 16 : 24, alignItems: 'stretch' }}>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-lg)', padding: mobile ? '32px 26px' : 44, background: 'linear-gradient(150deg, var(--sand), var(--clay))' }}>
            <img src={window.IMG('img/non-badge.png')} alt="" aria-hidden="true" style={{ position: 'absolute', right: mobile ? 16 : 22, top: mobile ? 16 : 22, width: mobile ? 64 : 84, height: mobile ? 64 : 84, pointerEvents: 'none' }} />
            <div style={{ position: 'relative' }}>
              <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--sienna)', marginBottom: 14 }}>non. circle</div>
              <h2 style={{ font: 'var(--text-h1)', fontSize: mobile ? 30 : 38, margin: '0 0 12px', color: 'var(--n-900)', lineHeight: 1.05, textWrap: 'balance' }}>Every order earns. Every point counts.</h2>
              <p style={{ font: 'var(--text-body)', color: 'var(--n-700)', margin: '0 0 26px', maxWidth: 400 }}>2 points per $1, plus perks for reviews, referrals and birthdays. Redeem for money off and free pieces.</p>
              <Button variant="primary" onClick={() => onNav('rewards')}>Join the circle</Button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateRows: 'repeat(3, 1fr)', gap: mobile ? 10 : 14 }}>
            {[['Every order', '2 points per $1 spent', '+2 / $1'], ['Write a review', 'Share a fit photo', '+150'], ['Refer a friend', 'They get 10% off their first piece', '+400']].map((w) => (
              <div key={w[0]} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: mobile ? '16px 20px' : '0 24px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ font: 'var(--text-body)', fontWeight: 600, color: 'var(--n-900)' }}>{w[0]}</div>
                  <div style={{ font: 'var(--text-body-sm)', color: 'var(--n-600)', marginTop: 2 }}>{w[1]}</div>
                </div>
                <span style={{ font: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--sienna)', whiteSpace: 'nowrap' }}>{w[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial band */}
      <section style={{ margin: mobile ? '44px 0' : '64px 0', display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', minHeight: mobile ? 0 : 460 }}>
        <div style={{ order: mobile ? 2 : 1, background: 'var(--sand)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: mobile ? '34px 24px' : '0 64px' }}>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--sienna)', marginBottom: 18 }}>Non. Athletics</div>
          <h2 style={{ font: 'var(--text-h1)', fontSize: mobile ? 34 : 48, margin: 0, color: 'var(--n-900)', lineHeight: 1.05 }}>heavy fleece,<br />worn in.</h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--n-700)', maxWidth: 380, marginTop: 20 }}>Garment-dyed heavyweight fleece with a full-zip hood — boxy, pre-distressed, unisex in sizes XS–XXL. Effortless, on purpose.</p>
          <div style={{ marginTop: 28 }}><Button variant="primary" onClick={() => onNav('collection', 'All')}>Shop the collection</Button></div>
        </div>
        <div style={{ order: mobile ? 1 : 2 }}>
          <img src={(categories.find((c) => c.name === 'Hoodies') || categories[0]).img} alt="" loading="lazy" style={{ display: 'block', width: '100%', height: mobile ? 'auto' : '100%', aspectRatio: mobile ? '1 / 1' : 'auto', objectFit: 'cover', background: '#1A1613' }} />
        </div>
      </section>
    </div>
  );
}
window.Home = Home;

})();

;(()=>{
// Collection / listing screen with filter rail for the Nonchalant web kit.
const { ProductCard, Tag, Divider } = window.NonchalantDesignSystem_440cc0;

function Collection({ title, onNav }) {
  const { products, sizes } = window.NCL_DATA;
  const mobile = window.useIsMobile(760);
  const cats = ['Tees', 'Hoodies', 'Bottoms', 'Basics'];
  const [selSizes, setSelSizes] = React.useState([]);
  const [selCats, setSelCats] = React.useState(() => (cats.includes(title) ? [title] : []));
  const [sort, setSort] = React.useState('featured');
  React.useEffect(() => { setSelCats(cats.includes(title) ? [title] : []); setSelSizes([]); setSort('featured'); }, [title]);
  const toggleSize = (s) => setSelSizes((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);
  const toggleCat = (c) => setSelCats((p) => p.length === 1 && p[0] === c ? [] : [c]);

  const priceNum = (p) => parseFloat(String(p.price).replace(/[^0-9.]/g, '')) || 0;
  let shown = products.filter((p) => {
    if (title === 'New') return p.isNew && !/sweatpant/i.test(p.name);
    if (title === 'Sale') return /sale/i.test(p.badge || '');
    return true;
  });
  if (selCats.length) shown = shown.filter((p) => selCats.includes(p.cat));
  if (sort === 'price-low') shown = shown.slice().sort((a, b) => priceNum(a) - priceNum(b));
  else if (sort === 'price-high') shown = shown.slice().sort((a, b) => priceNum(b) - priceNum(a));
  else if (sort === 'newest') shown = shown.slice().sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  else if (title === 'Hoodies') shown.sort((a, b) => Number(Boolean(b.fromDrop)) - Number(Boolean(a.fromDrop)));

  const eyebrow = { font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-700)', marginBottom: 14 };
  return (
    <div style={{ padding: mobile ? '28px 20px 60px' : '40px 40px 80px' }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--n-500)', marginBottom: 10 }}>Shop / {title === 'All' ? 'Shop all' : title === 'New' ? 'New arrivals' : title}</div>
        <h1 style={{ font: 'var(--text-h1)', margin: 0, color: 'var(--n-900)' }}>{title === 'All' ? 'Shop all' : title === 'New' ? 'New arrivals' : title}</h1>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '220px 1fr', gap: mobile ? 22 : 48 }}>
        {/* Filters */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            {!mobile && <div style={eyebrow}>Category</div>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {cats.map((c) => <Tag key={c} selected={selCats.includes(c)} onClick={() => toggleCat(c)}>{c}</Tag>)}
            </div>
          </div>
          <Divider />
          <div>
            {!mobile && <div style={eyebrow}>Size</div>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {sizes.map((s) => <Tag key={s} selected={selSizes.includes(s)} onClick={() => toggleSize(s)}>{s}</Tag>)}
            </div>
          </div>
        </aside>
        {/* Grid */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22, gap: 12 }}>
            <span style={{ font: 'var(--text-body-sm)', color: 'var(--n-500)' }}>{shown.length} item{shown.length === 1 ? '' : 's'}</span>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--n-600)' }}>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', font: 'var(--text-body-sm)', color: 'var(--n-900)', background: 'var(--surface-page)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)', padding: '9px 32px 9px 15px', cursor: 'pointer', backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23564E48' stroke-width='2'><path d='M6 9l6 6 6-6'/></svg>\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}>
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: mobile ? '22px 14px' : '30px 24px' }}>
            {shown.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', padding: '60px 0', textAlign: 'center', font: 'var(--text-body)', color: 'var(--n-500)' }}>{title === 'Sale' ? 'Nothing on sale right now — check back after the next drop.' : 'Nothing here yet — try another filter.'}</div>
            ) : shown.map((p) => (
              <ProductCard key={p.id} name={p.name} price={p.price} badge={p.badge} swatchColor={p.fill} colors={p.colors}
                image={<Shot img={p.img} fill={p.fill} />}
                onClick={() => onNav('product', p)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
window.Collection = Collection;

})();

;(()=>{
// Product detail (PDP) screen for the Nonchalant web kit.
const { Button, SizeSwatch, ColorSwatch, Accordion, Badge } = window.NonchalantDesignSystem_440cc0;

function Product({ product, onAdd, onNav }) {
  const p = product || window.NCL_DATA.products[0];
  const mobile = window.useIsMobile(860);
  const { sizes, products } = window.NCL_DATA;
  const [size, setSize] = React.useState(null);
  const [color, setColor] = React.useState(0);
  const [face, setFace] = React.useState('front');
  const [guide, setGuide] = React.useState(false);
  const [toast, setToast] = React.useState('');
  const [zoom, setZoom] = React.useState(null);
  const [zi, setZi] = React.useState(0);
  const zoomRef = React.useRef(null);
  const galleryRef = React.useRef(null);
  const lockRef = React.useRef(0);
  const toastT = React.useRef(null);
  React.useEffect(() => { setSize(null); setColor(0); setFace('front'); setToast(''); }, [p.id]);
  const c = p.colors[color] || p.colors[0];
  const faces = [{ k: 'front', img: c.img }];
  if (c.back) faces.push({ k: 'back', img: c.back });
  const fi = Math.max(0, faces.findIndex((f) => f.k === face));
  const cur = faces[fi];
  const shots = [].concat(c.models || (c.model ? [c.model] : []), p.models || []);
  const slots = p.fromDrop ? shots : shots.length ? Array.from({ length: 4 }, (_, i) => shots[i] || null) : [];
  const tile = '#E6DAC6';
  const avail = Array.isArray(p.sizes) ? p.sizes : sizes.slice(0, 7);
  const canPurchase = Boolean(p.price && avail.length);
  const onZScroll = () => { const el = zoomRef.current; if (!el) return; const kids = el.querySelectorAll('[data-zi]'); let best = 0, bd = Infinity; const anchor = el.scrollTop + el.clientHeight / 2; kids.forEach((k) => { const c2 = k.offsetTop + k.offsetHeight / 2; const d = Math.abs(c2 - anchor); if (d < bd) { bd = d; best = +k.getAttribute('data-zi'); } }); setZi(best); };

  // Swipe-only gallery: a horizontal swipe (touch, or mouse click-drag) flips
  // front↔back in a continuous loop. Products with no back view answer a swipe with
  // a nudge toward the color variants. Wheel-scroll, hover, and tap never change it.
  const flashToast = () => {
    setToast(p.colors.length > 1 ? 'Just the front on this one — try another color.' : 'Just the front on this one — no back view.');
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(''), 2400);
  };
  const step = () => {
    if (faces.length > 1) setFace((f) => { const i = Math.max(0, faces.findIndex((x) => x.k === f)); return faces[(i + 1) % faces.length].k; });
    else flashToast();
  };
  React.useEffect(() => () => clearTimeout(toastT.current), []);
  React.useEffect(() => {
    if (zoom == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const zel = zoomRef.current;
    if (zel) { const kid = zel.querySelector('[data-zi="' + zoom + '"]'); if (kid) zel.scrollTop = Math.max(0, kid.offsetTop - 64); setZi(zoom); }
    const onKey = (e) => { if (e.key === 'Escape') setZoom(null); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [zoom]);
  React.useEffect(() => {
    const el = galleryRef.current; if (!el) return;
    const cool = () => { const now = Date.now(); if (now - lockRef.current < 350) return false; lockRef.current = now; return true; };
    let sx = 0, sy = 0, down = false;
    const finish = (x, y) => {
      if (!down) return; down = false;
      const dx = x - sx, dy = y - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2 && cool()) step();
    };
    // Touch (mobile) — vertical scroll passes through, horizontal swipes flip views.
    const onTS = (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; down = true; };
    const onTM = (e) => { if (!down) return; const t = e.touches[0]; if (Math.abs(t.clientX - sx) > Math.abs(t.clientY - sy) && Math.abs(t.clientX - sx) > 12) e.preventDefault(); };
    const onTE = (e) => { const t = (e.changedTouches && e.changedTouches[0]) || {}; finish(t.clientX == null ? sx : t.clientX, t.clientY == null ? sy : t.clientY); };
    // Mouse (desktop) — click-drag horizontally to swipe.
    const onMD = (e) => { e.preventDefault(); sx = e.clientX; sy = e.clientY; down = true; };
    const onMU = (e) => finish(e.clientX, e.clientY);
    el.addEventListener('touchstart', onTS, { passive: true });
    el.addEventListener('touchmove', onTM, { passive: false });
    el.addEventListener('touchend', onTE);
    el.addEventListener('mousedown', onMD);
    window.addEventListener('mouseup', onMU);
    return () => {
      el.removeEventListener('touchstart', onTS); el.removeEventListener('touchmove', onTM); el.removeEventListener('touchend', onTE);
      el.removeEventListener('mousedown', onMD); window.removeEventListener('mouseup', onMU);
    };
  }, [p.id, color, faces.length]);

  return (
    <div style={{ padding: mobile ? '16px 20px 60px' : '24px 40px 80px' }}>
      <div style={{ font: 'var(--text-caption)', color: 'var(--n-500)', marginBottom: 20 }}>
        <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', padding: 0 }}>Home</button> / {p.cat} / {p.name}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.3fr 1fr', gap: mobile ? 28 : 56, alignItems: 'start' }}>
        {/* Gallery */}
        <div style={{ position: mobile ? 'static' : 'sticky', top: 92 }}>
          <div ref={galleryRef} style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: faces.length > 1 ? 'grab' : 'default', touchAction: 'pan-y', userSelect: 'none', WebkitUserSelect: 'none' }}>
            {cur ? <Shot img={cur.img} fill={tile} ratio="1 / 1" pad="6%" /> : null}
            {faces.length > 1 && (
              <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 9 }}>
                {faces.map((f) => (
                  <span key={f.k} style={{ width: 7, height: 7, borderRadius: 999, background: face === f.k ? 'var(--n-900)' : 'rgba(23,19,15,.26)', boxShadow: face === f.k ? '0 1px 5px rgba(0,0,0,.4)' : 'none', transition: 'background var(--dur-fast) var(--ease-standard)' }} />
                ))}
              </div>
            )}
            {toast && (
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 16, display: 'flex', justifyContent: 'center', padding: '0 12px', pointerEvents: 'none' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, maxWidth: '84%', padding: '10px 15px', borderRadius: 'var(--radius-pill)', background: 'rgba(23,19,15,.92)', color: 'var(--n-50)', font: 'var(--text-caption)', boxShadow: 'var(--shadow-md)', animation: 'nclPop .3s var(--ease-out)', textAlign: 'left' }}>
                  <Figure color="var(--fawn)" style={{ width: 13, height: 18, flexShrink: 0 }} />
                  <span>{toast}</span>
                </div>
              </div>
            )}
          </div>
          {shots.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-600)', marginBottom: 10 }}>Tap to view on body{p.fromDrop && ' · AI fit previews'}</div>
              <div style={{ display: 'grid', gridTemplateColumns: p.fromDrop ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, 1fr)', maxWidth: p.fromDrop ? 420 : undefined, gap: mobile ? 8 : 10 }}>
                {slots.map((m, i) => m ? (
                  <button key={i} onClick={() => setZoom(i)} aria-label={p.id === 'skeleton-pull-over' ? (i < 2 ? (i === 0 ? 'View women front view' : 'View women back view') : (i === 2 ? 'View men front view' : 'View men back view')) : (p.fromDrop ? (i === 0 ? 'View on female model' : 'View on male model') : 'View model photo')} style={{ padding: 0, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'zoom-in', background: 'var(--n-200)', aspectRatio: '1 / 1', display: 'block', position: 'relative' }}>
                    <img loading="lazy" decoding="async" src={window.IMG(m)} alt={p.name + ' worn by a model'} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    {p.id === 'skeleton-pull-over' && <span style={{ position: 'absolute', left: 6, bottom: 6, padding: '4px 7px', borderRadius: 'var(--radius-pill)', background: 'rgba(23,19,15,.82)', color: '#fff', font: 'var(--text-eyebrow)', fontSize: 9, letterSpacing: '.08em' }}>{i === 0 ? 'WOMEN · FRONT' : i === 1 ? 'WOMEN · BACK' : i === 2 ? 'MEN · FRONT' : 'MEN · BACK'}</span>}
                  </button>
                ) : (
                  <div key={i} style={{ border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)', aspectRatio: '1 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-sunken)' }}>
                    <Figure color="var(--n-300)" style={{ width: 15, height: 22 }} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        {/* Buy box */}
        <div style={{ position: mobile ? 'static' : 'sticky', top: 92, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {p.badge && <Badge tone="neutral">{p.badge}</Badge>}
          <div>
            <h1 style={{ font: 'var(--text-h2)', margin: '0 0 8px', color: 'var(--n-900)' }}>{p.name}</h1>
            <div style={{ font: 'var(--text-lg)', color: 'var(--n-900)' }}>{p.price}</div>
          </div>
          <div>
            <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-600)', marginBottom: 12 }}>Color — {c.name}</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {p.colors.map((cc, i) => <ColorSwatch key={i} color={cc.color} name={cc.name} size="lg" selected={i === color} onClick={() => { setColor(i); setFace('front'); setZoom(null); }} />)}
            </div>
          </div>
          {canPurchase && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-600)' }}>Size</span>
                {!p.fit && <button onClick={() => setGuide(!guide)} style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'var(--text-caption)', color: 'var(--n-600)', textDecoration: 'underline' }}>Size guide</button>}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {avail.map((s, i) => <SizeSwatch key={s} label={s} selected={size === s} onClick={() => setSize(s)} />)}
              </div>
              {guide && !p.fit && (
                <div style={{ marginTop: 14, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: 14 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '64px repeat(6, 1fr)', gap: 6, font: 'var(--text-caption)', color: 'var(--n-700)', textAlign: 'center' }}>
                    <span style={{ fontWeight: 600, textAlign: 'left' }}>Size</span>{['XS','S','M','L','XL','XXL'].map((s) => <span key={s} style={{ fontWeight: 600 }}>{s}</span>)}
                    <span style={{ textAlign: 'left' }}>Chest</span>{['19"','20"','21.5"','23"','24.5"','26"'].map((cw, i2) => <span key={i2}>{cw}</span>)}
                  </div>
                  <p style={{ font: 'var(--text-caption)', color: 'var(--n-500)', margin: '10px 0 0' }}>Boxy, unisex cut — size down for a fitted look.</p>
                </div>
              )}
            </div>
          )}
          <Button variant="primary" size="lg" fullWidth disabled={!canPurchase || !size} onClick={() => canPurchase && size && onAdd(p, { color: c.name, size: size, img: c.img, fill: c.tile })}>
            {canPurchase ? (size ? 'Add to bag' : 'Select a size') : 'Coming soon'}
          </Button>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Accordion title="Details & fit" defaultOpen>
              {p.fit || <>Heavyweight 240gsm combed cotton, cut boxy and unisex — relaxed through the body and shoulders with a slight drop shoulder. True to size for an easy, oversized drape; size down for a closer, cropped fit. No pre-distressing, no factory “destroying,” no rips we charge you extra for — at these prices you get the whole garment, every thread you paid for. Want it lived-in? That part’s yours to earn (we’ll leave the distressing to you). Shot on people, not retouched into fiction — what you see is what lands on you.</>}
            </Accordion>
            {!p.fit && <Accordion title="Fabric & care">100% combed cotton, 240gsm. Machine wash cold, hang or lay flat to dry.</Accordion>}
            <Accordion title="Shipping & returns">Free shipping over $75. Free 30-day returns.</Accordion>
          </div>
        </div>
      </div>

      {/* You may also like */}
      <section style={{ marginTop: mobile ? 56 : 80 }}>
        <h2 style={{ font: 'var(--text-h3)', margin: '0 0 24px', color: 'var(--n-900)' }}>You may also like</h2>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: mobile ? '22px 14px' : 24 }}>
          {products.filter((x) => x.id !== p.id && x.cat === p.cat).concat(products.filter((x) => x.id !== p.id && x.cat !== p.cat)).slice(0, 4).map((x) => (
            <div key={x.id} style={{ cursor: 'pointer' }} onClick={() => { onNav('product', x); window.scrollTo(0,0); }}>
              <Shot img={x.img} fill={x.fill} style={{ borderRadius: 'var(--radius-md)' }} />
              <div style={{ font: 'var(--text-body-sm)', color: 'var(--n-900)', marginTop: 10 }}>{x.name}</div>
              <div style={{ font: 'var(--text-caption)', color: 'var(--n-600)' }}>{x.price}</div>
            </div>
          ))}
        </div>
      </section>

      {zoom != null && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(23,19,15,.94)', animation: 'nclPop .22s var(--ease-out)' }}>
          <div ref={zoomRef} onScroll={onZScroll} onClick={() => setZoom(null)} style={{ position: 'absolute', inset: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch', padding: mobile ? '64px 16px 48px' : '72px 40px 56px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: mobile ? 12 : 16, maxWidth: mobile ? 460 : 560, margin: '0 auto' }}>
              {shots.map((m, i) => (
                <div key={i} data-zi={i} onClick={(e) => { e.stopPropagation(); const el = zoomRef.current; if (!el) return; const kid = el.querySelector('[data-zi="' + ((i + 1) % shots.length) + '"]'); if (kid) el.scrollTo({ top: Math.max(0, kid.offsetTop - 64), behavior: i === shots.length - 1 ? 'auto' : 'smooth' }); }} style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer', boxShadow: 'var(--shadow-lg)', position: 'relative' }}>
                  <img loading="lazy" decoding="async" src={window.IMG(m)} alt={p.name + ' worn by a model'} draggable={false} style={{ width: '100%', display: 'block' }} />
                  {p.id === 'skeleton-pull-over' && <span style={{ position: 'absolute', left: 10, top: 10, padding: '6px 9px', borderRadius: 'var(--radius-pill)', background: 'rgba(23,19,15,.82)', color: '#fff', font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.08em' }}>{i === 0 ? 'WOMEN · FRONT' : i === 1 ? 'WOMEN · BACK' : i === 2 ? 'MEN · FRONT' : 'MEN · BACK'}</span>}
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'fixed', top: 16, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', pointerEvents: 'none' }}>
            <button onClick={() => setZoom(null)} aria-label="Close" style={{ pointerEvents: 'auto', width: 44, height: 44, borderRadius: 999, border: 'none', cursor: 'pointer', background: 'rgba(23,19,15,.6)', color: 'var(--n-0)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {!mobile && <span style={{ font: 'var(--text-caption)', color: 'rgba(244,239,232,.75)' }}>Tap photo for next · scroll to browse</span>}
              <span style={{ font: 'var(--text-caption)', color: 'var(--n-0)', background: 'rgba(23,19,15,.6)', padding: '6px 12px', borderRadius: 999 }}>{zi + 1} / {shots.length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
window.Product = Product;

})();

;(()=>{
// Rewards page — ported from the ZOZ store points system, Nonchalant design system.
const { Button } = window.NonchalantDesignSystem_440cc0;

const EARN_WAYS = [
  { label: 'Every order', note: '2 points per $1 spent', pts: '+2 / $1' },
  { label: 'Write a review', note: 'Share a fit photo', pts: '+150' },
  { label: 'Refer a friend', note: 'They get 10% off their first piece, you get points', pts: '+400' },
  { label: 'Birthday drop', note: 'Every year on us', pts: '+300' },
];
const REDEEM = [
  { value: '$5 off', label: '800 points', need: 800 },
  { value: '$25 off', label: '2,000 points', need: 2000 },
  { value: '$60 off', label: '4,500 points', need: 4500 },
  { value: 'Free hoodie', label: '9,000 points', need: 9000 },
];
const TIERS = [
  { name: 'Crew', at: 0 },
  { name: 'Insider', at: 1500 },
  { name: 'Icon', at: 4000 },
];

function Rewards({ points, onNav }) {
  const pts = points || 0;
  const mobile = window.useIsMobile(760);
  let ti = 0;
  TIERS.forEach((t, i) => { if (pts >= t.at) ti = i; });
  const cur = TIERS[ti], next = TIERS[Math.min(ti + 1, TIERS.length - 1)];
  const span = Math.max(1, next.at - cur.at);
  const pct = ti >= TIERS.length - 1 ? 100 : Math.min(100, Math.round((pts - cur.at) / span * 100));
  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: mobile ? '32px 20px 64px' : '48px 40px 90px' }}>
      <div style={{ font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--sienna)', marginBottom: 12 }}>non. circle</div>
      <h1 style={{ font: 'var(--text-h1)', fontSize: mobile ? 40 : 52, margin: '0 0 36px', color: 'var(--n-900)' }}>Rewards</h1>
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1.1fr', gap: mobile ? 22 : 30, alignItems: 'start' }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-lg)', padding: mobile ? 30 : 40, background: 'linear-gradient(150deg, var(--n-800), var(--cocoa))', color: 'var(--n-0)', ...(mobile ? {} : { position: 'sticky', top: 100 }) }}>
          <Figure color="rgba(255,255,255,.06)" style={{ position: 'absolute', right: -20, bottom: -28, width: 150, height: 207, pointerEvents: 'none' }} />
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)' }}>Your balance</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 10 }}>
            <span style={{ font: 'var(--text-display)', fontSize: mobile ? 52 : 64, lineHeight: 1, letterSpacing: '-.02em' }}>{pts.toLocaleString()}</span>
            <span style={{ font: 'var(--text-body-sm)', color: 'rgba(255,255,255,.6)', paddingBottom: 6 }}>points</span>
          </div>
          <div style={{ marginTop: 26 }}>
            <div style={{ height: 8, borderRadius: 'var(--radius-pill)', background: 'rgba(255,255,255,.18)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: pct + '%', background: 'var(--fawn)', borderRadius: 'var(--radius-pill)', transition: 'width var(--dur-slow) var(--ease-out)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, font: 'var(--text-caption)', color: 'rgba(255,255,255,.65)' }}>
              <span>{cur.name}</span>
              {ti < TIERS.length - 1 ? <span>{(next.at - pts).toLocaleString()} pts to {next.name}</span> : <span>Top tier</span>}
            </div>
          </div>
          <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,.14)', font: 'var(--text-body-sm)', color: 'rgba(255,255,255,.7)', lineHeight: 1.55 }}>
            Points land automatically after every order and never expire while your account is active.
          </div>
        </div>
        <div>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--n-500)', marginBottom: 14 }}>Ways to earn</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {EARN_WAYS.map((w) => (
              <div key={w.label} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ font: 'var(--text-body)', fontWeight: 600, color: 'var(--n-900)' }}>{w.label}</div>
                  <div style={{ font: 'var(--text-body-sm)', color: 'var(--n-600)', marginTop: 2 }}>{w.note}</div>
                </div>
                <span style={{ font: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--sienna)', whiteSpace: 'nowrap' }}>{w.pts}</span>
              </div>
            ))}
          </div>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--n-500)', margin: '28px 0 14px' }}>Redeem</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {REDEEM.map((r) => {
              const ok = pts >= r.need;
              return (
                <div key={r.value} style={{ borderRadius: 'var(--radius-md)', padding: 20, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', opacity: ok ? 1 : .55 }}>
                  <div style={{ font: 'var(--text-h3)', fontSize: 24, color: 'var(--n-900)' }}>{r.value}</div>
                  <div style={{ font: 'var(--text-caption)', color: 'var(--n-500)', margin: '4px 0 14px' }}>{r.label}</div>
                  <Button variant={ok ? 'primary' : 'secondary'} size="sm" disabled={!ok}>{ok ? 'Redeem' : 'Locked'}</Button>
                </div>
              );
            })}
          </div>
          <p style={{ font: 'var(--text-caption)', color: 'var(--n-500)', marginTop: 18 }}>Redemptions apply as a discount code at checkout. <button onClick={() => onNav('collection', 'New')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit', color: 'var(--sienna)', textDecoration: 'underline' }}>Keep shopping →</button></p>
        </div>
      </div>
    </div>
  );
}
window.Rewards = Rewards;

})();

;(()=>{
// Admin / store manager for the Nonchalant storefront.
const { Button, IconButton } = window.NonchalantDesignSystem_440cc0;

const CATS = ['Tees', 'Hoodies', 'Bottoms', 'Basics'];
const A_FIELD = { border: '1px solid var(--n-300)', borderRadius: 'var(--radius-sm)', padding: '10px 12px', font: 'var(--text-body-sm)', color: 'var(--n-900)', background: 'var(--n-0)', width: '100%', boxSizing: 'border-box' };
const A_LABEL = { font: 'var(--text-eyebrow)', fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-600)', marginBottom: 6, display: 'block' };

function readImage(file, cb) {
  const r = new FileReader();
  r.onload = () => cb(r.result);
  r.readAsDataURL(file);
}

function Admin({ onNav }) {
  const [items, setItems] = React.useState(() => JSON.parse(JSON.stringify(window.NCL_ALL || [])));
  const [repo, setRepo] = React.useState(window.NCL_STORE.savedRepo());
  const [token, setToken] = React.useState(window.NCL_STORE.savedToken());
  const [status, setStatus] = React.useState('');
  const [cats, setCats] = React.useState(() => (window.NCL_DATA.categories || []).slice());

  // Persist working set into overrides + live storefront on every change.
  function commit(next) {
    setItems(next);
    const ov = { _order: [], _new: [], _cats: (window.NCL_STORE.getOverrides()._cats || {}) };
    next.forEach((p) => {
      ov._order.push(p.id);
      const rec = { name: p.name, price: p.price, cat: p.cat, tag: p.tag || '', isNew: !!p.isNew, badge: p.badge || '', hidden: !!p.hidden, colors: p.colors };
      if (p.__new) ov._new.push(Object.assign({ id: p.id, __new: true }, rec));
      else ov[p.id] = rec;
    });
    const keep = {};
    next.forEach((p) => { keep[p.id] = 1; });
    (window.NCL_BASE || []).forEach((b) => { if (!keep[b.id]) ov[b.id] = { deleted: true }; });
    window.NCL_STORE.saveOverrides(ov);
  }

  const setCatImg = (name, dataUri) => {
    window.NCL_STORE.setCatImg(name, dataUri);
    setCats((window.NCL_DATA.categories || []).slice());
  };
  const setField = (idx, key, val) => { const n = items.slice(); n[idx] = Object.assign({}, n[idx], { [key]: val }); commit(n); };
  const setColor = (idx, ci, key, val) => {
    const n = items.slice(); const p = Object.assign({}, n[idx]);
    p.colors = p.colors.map((c, i) => i === ci ? Object.assign({}, c, { [key]: val }) : c);
    n[idx] = p; commit(n);
  };
  const addColor = (idx) => { const n = items.slice(); const p = Object.assign({}, n[idx]); p.colors = p.colors.concat([{ name: 'New', color: '#CFC3B0', tile: '#E6DAC6', img: '' }]); n[idx] = p; commit(n); };
  const removeColor = (idx, ci) => { const n = items.slice(); const p = Object.assign({}, n[idx]); if (p.colors.length <= 1) return; p.colors = p.colors.filter((_, i) => i !== ci); n[idx] = p; commit(n); };
  const addProduct = () => {
    const n = items.concat([{ id: 'custom-' + Date.now(), __new: true, name: 'New Product', price: '$0', cat: 'Tees', tag: '', isNew: true, colors: [{ name: 'Default', color: '#CFC3B0', tile: '#E6DAC6', img: '' }] }]);
    commit(n);
  };
  const removeProduct = (idx) => { if (!confirm('Delete this product?')) return; commit(items.filter((_, i) => i !== idx)); };
  const move = (idx, dir) => { const j = idx + dir; if (j < 0 || j >= items.length) return; const n = items.slice(); const t = n[idx]; n[idx] = n[j]; n[j] = t; commit(n); };

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '40px 40px 120px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
        <div>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--sienna)', marginBottom: 8 }}>Admin</div>
          <h1 style={{ font: 'var(--text-h1)', margin: 0, color: 'var(--n-900)' }}>Store manager</h1>
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--n-600)', maxWidth: 560, marginTop: 10 }}>Edit names, prices, categories, tags, colors and photos, reorder, hide or add products. Changes preview live; hit Publish to push to your site.</p>
        </div>
        <Button variant="secondary" onClick={() => onNav('home')}>← Back to store</Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {items.map((p, idx) => (
          <div key={p.id} style={{ background: p.hidden ? 'var(--n-100)' : 'var(--surface-card, #fff)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 20, opacity: p.hidden ? 0.7 : 1 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 1fr', gap: 12, alignItems: 'end' }}>
              <div><label style={A_LABEL}>Name</label><input value={p.name} onChange={(e) => setField(idx, 'name', e.target.value)} style={A_FIELD} /></div>
              <div><label style={A_LABEL}>Price</label><input value={p.price} onChange={(e) => setField(idx, 'price', e.target.value)} style={A_FIELD} /></div>
              <div><label style={A_LABEL}>Category</label>
                <select value={p.cat} onChange={(e) => setField(idx, 'cat', e.target.value)} style={A_FIELD}>{CATS.map((c) => <option key={c} value={c}>{c}</option>)}</select>
              </div>
              <div><label style={A_LABEL}>Badge / tag</label><input value={p.badge || ''} onChange={(e) => setField(idx, 'badge', e.target.value)} placeholder="e.g. New" style={A_FIELD} /></div>
            </div>

            <div style={{ display: 'flex', gap: 20, alignItems: 'center', margin: '14px 0' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--text-body-sm)', color: 'var(--n-800)', cursor: 'pointer' }}>
                <input type="checkbox" checked={!!p.isNew} onChange={(e) => setField(idx, 'isNew', e.target.checked)} /> Show in “New”
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--text-body-sm)', color: 'var(--n-800)', cursor: 'pointer' }}>
                <input type="checkbox" checked={!!p.hidden} onChange={(e) => setField(idx, 'hidden', e.target.checked)} /> Hidden
              </label>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                <button onClick={() => move(idx, -1)} title="Move up" style={miniBtn}>↑</button>
                <button onClick={() => move(idx, 1)} title="Move down" style={miniBtn}>↓</button>
                <button onClick={() => removeProduct(idx)} title="Delete" style={Object.assign({}, miniBtn, { color: 'var(--error)' })}>Delete</button>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
              <div style={Object.assign({}, A_LABEL, { marginBottom: 10 })}>Colors & photos</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {p.colors.map((c, ci) => (
                  <div key={ci} style={{ width: 200, border: '1px solid var(--n-200)', borderRadius: 'var(--radius-md)', padding: 12 }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                      {['img', 'back'].map((slot) => (
                        <label key={slot} style={{ flex: 1, cursor: 'pointer' }}>
                          <div style={{ aspectRatio: '1 / 1', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: c.tile || '#E6DAC6', position: 'relative', border: '1px solid var(--n-200)' }}>
                            {c[slot] ? <img src={window.IMG(c[slot])} alt="" style={{ position: 'absolute', inset: '6%', width: '88%', height: '88%', objectFit: 'contain' }} />
                              : <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', font: 'var(--text-caption)', color: 'var(--n-500)' }}>{slot === 'img' ? 'Front' : 'Back'}</span>}
                          </div>
                          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files[0]; if (f) readImage(f, (d) => setColor(idx, ci, slot, d)); }} />
                        </label>
                      ))}
                    </div>
                    <input value={c.name} onChange={(e) => setColor(idx, ci, 'name', e.target.value)} placeholder="Color name" style={Object.assign({}, A_FIELD, { marginBottom: 6, padding: '7px 9px' })} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <input type="color" value={c.color || '#CFC3B0'} onChange={(e) => setColor(idx, ci, 'color', e.target.value)} style={{ width: 34, height: 30, border: 'none', background: 'none', cursor: 'pointer' }} />
                      <span style={{ font: 'var(--text-caption)', color: 'var(--n-500)' }}>Swatch</span>
                      {p.colors.length > 1 && <button onClick={() => removeColor(idx, ci)} style={Object.assign({}, miniBtn, { marginLeft: 'auto', color: 'var(--error)' })}>✕</button>}
                    </div>
                  </div>
                ))}
                <button onClick={() => addColor(idx)} style={{ width: 200, minHeight: 120, border: '1px dashed var(--n-400)', borderRadius: 'var(--radius-md)', background: 'none', cursor: 'pointer', color: 'var(--n-600)', font: 'var(--text-body-sm)' }}>+ Add color</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 36, background: 'var(--surface-card, #fff)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 20 }}>
        <div style={Object.assign({}, A_LABEL, { marginBottom: 4 })}>Category tile photos</div>
        <p style={{ font: 'var(--text-caption)', color: 'var(--n-600)', margin: '0 0 14px' }}>The four “Shop by category” photos on the homepage. Square images work best. Publish to push them live.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {cats.map((c) => (
            <div key={c.name} style={{ width: 170 }}>
              <label style={{ cursor: 'pointer', display: 'block' }}>
                <div style={{ aspectRatio: '1 / 1', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: c.fill || '#E6DAC6', border: '1px solid var(--n-200)', position: 'relative' }}>
                  {c.img ? <img src={window.IMG(c.img)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    : <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', font: 'var(--text-caption)', color: 'var(--n-500)' }}>Upload</span>}
                </div>
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files[0]; if (f) readImage(f, (d) => setCatImg(c.name, d)); }} />
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <span style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-800)' }}>{c.name}</span>
                <button onClick={() => setCatImg(c.name, null)} title="Restore original" style={Object.assign({}, miniBtn, { marginLeft: 'auto', padding: '4px 8px' })}>Reset</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={addProduct} style={{ marginTop: 16, border: '1px dashed var(--n-400)', background: 'none', color: 'var(--sienna)', borderRadius: 'var(--radius-md)', padding: '16px 26px', font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', cursor: 'pointer', width: '100%' }}>+ Add a product</button>

      <div style={{ marginTop: 36, background: 'var(--n-900)', borderRadius: 'var(--radius-lg)', padding: 26 }}>
        <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--fawn)', marginBottom: 16 }}>Publish to live site</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 520 }}>
          <input value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="github-user/repo" style={{ background: 'var(--n-800)', border: '1px solid var(--n-700)', borderRadius: 'var(--radius-sm)', padding: '12px 14px', color: 'var(--n-50)', font: 'var(--text-body-sm)' }} />
          <input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="GitHub token (Contents: read/write)" style={{ background: 'var(--n-800)', border: '1px solid var(--n-700)', borderRadius: 'var(--radius-sm)', padding: '12px 14px', color: 'var(--n-50)', font: 'var(--text-body-sm)' }} />
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button variant="accent" onClick={() => window.NCL_STORE.publish(repo, token, setStatus)}>Publish</Button>
            <button onClick={() => { if (confirm('Discard all local edits?')) { window.NCL_STORE.resetAll(); setItems(JSON.parse(JSON.stringify(window.NCL_ALL))); setStatus('Reset to defaults'); } }} style={{ background: 'none', border: '1px solid var(--n-700)', color: 'var(--n-300)', borderRadius: 'var(--radius-sm)', padding: '12px 18px', font: 'var(--text-eyebrow)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', cursor: 'pointer' }}>Reset</button>
            <span style={{ font: 'var(--text-body-sm)', color: 'var(--fawn)' }}>{status}</span>
          </div>
          <p style={{ font: 'var(--text-caption)', color: 'var(--n-500)', margin: '6px 0 0' }}>Token: github.com → Settings → Developer settings → Fine-grained tokens → repo access with <b style={{ color: 'var(--n-300)' }}>Contents: Read and write</b>.</p>
        </div>
      </div>
    </div>
  );
}

const miniBtn = { background: 'none', border: '1px solid var(--n-300)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', font: 'var(--text-caption)', color: 'var(--n-700)', cursor: 'pointer' };
window.Admin = Admin;

})();

;(()=>{
// Cart drawer for the Nonchalant web kit.
const { Button, IconButton, Divider } = window.NonchalantDesignSystem_440cc0;

function CartDrawer({ open, items, onClose, onQty, onRemove, onNav }) {
  const subtotal = items.reduce((s, it) => s + it.priceNum * it.qty, 0);
  const perk = !!(window.NCLPerk && window.NCLPerk.active());
  const perkDays = perk ? window.NCLPerk.daysLeft() : 0;
  const [note, setNote] = React.useState('');
  const [checkingOut, setCheckingOut] = React.useState(false);
  const checkoutInFlight = React.useRef(false);
  const CHECKOUT_API = 'https://silent-grass-bca1.terrell-greene15.workers.dev';
  function checkout() {
    const payload = items.map((it) => ({ name: it.name + (it.color ? ' — ' + it.color : '') + ' · Size ' + it.size, amount: Math.round(it.priceNum * 100), quantity: it.qty }));
    if (!payload.length || checkoutInFlight.current) return;
    checkoutInFlight.current = true;
    setCheckingOut(true);
    setNote('');
    const eventId = 'ev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const qty = items.reduce((s, it) => s + it.qty, 0);
    let epik = '';
    try {
      epik = new URLSearchParams(window.location.search).get('epik') || (document.cookie.match(/_epik=([^;]+)/) || [])[1] || '';
      if (epik) epik = decodeURIComponent(epik);
    } catch (e) {}
    try { localStorage.setItem('ncl-pending-points', String(subtotal * 2)); localStorage.setItem('ncl-pending-qty', String(qty)); localStorage.setItem('ncl-pending-eventid', eventId); } catch (e) {}
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),20000);
    fetch(CHECKOUT_API, {signal:controller.signal, method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: payload, origin: window.location.origin, shipPerk: perk, eventId: eventId, qty: qty, epik: epik }) })
      .then(async (response) => {
        if (!response.ok) throw new Error('Checkout request failed');
        const { url } = await response.json();
        if (!url) throw new Error('Checkout link missing');
        window.location.assign(url);
      })
      .catch(() => {
        checkoutInFlight.current = false;
        setCheckingOut(false);
        setNote('Checkout couldn’t open. Please try again.');
      }).finally(()=>clearTimeout(timer));
  }
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: '#564E48', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity var(--dur-base) var(--ease-standard)', zIndex: 40 }} />
      <aside style={{ position: 'fixed', top: 0, right: 0, height: '100%', width: 420, maxWidth: '92vw', background: 'var(--surface-page)', zIndex: 50, transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform var(--dur-slow) var(--ease-out)', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <span style={{ font: 'var(--text-eyebrow)', fontSize: 13, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--n-900)' }}>Your bag ({items.length})</span>
          <IconButton variant="ghost" aria-label="Close" onClick={onClose}><NclIcon.close /></IconButton>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 24px' }}>
          {items.length === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '54px 20px 40px' }}>
              <Figure color="var(--n-300)" style={{ width: 92, height: 128, marginBottom: 22 }} />
              <div style={{ font: 'var(--text-h3)', fontSize: 21, color: 'var(--n-900)', marginBottom: 8 }}>Nothing in here… yet.</div>
              <p style={{ font: 'var(--text-body-sm)', color: 'var(--n-500)', margin: '0 0 24px', maxWidth: 250 }}>Even non would shrug at an empty bag. Let’s fix that.</p>
              <Button variant="primary" onClick={() => { onClose(); if (onNav) onNav('collection', 'New'); }}>Start shopping</Button>
            </div>
          )}
          {items.map((it) => (
            <div key={it.key} style={{ display: 'flex', gap: 14, padding: '18px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              {it.img ? <Shot img={it.img} fill={it.fill} ratio="1 / 1" pad="10%" style={{ width: 76, flexShrink: 0, borderRadius: 'var(--radius-sm)' }} /> : <Ph fill={it.fill} ratio="1 / 1" style={{ width: 76, flexShrink: 0, borderRadius: 'var(--radius-sm)' }} />}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ font: 'var(--text-body-sm)', color: 'var(--n-900)', fontWeight: 500 }}>{it.name}</span>
                  <span style={{ font: 'var(--text-body-sm)', color: 'var(--n-900)' }}>{it.price}</span>
                </div>
                <span style={{ font: 'var(--text-caption)', color: 'var(--n-500)' }}>{it.color} · {it.size}</span>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, border: '1px solid var(--n-300)', borderRadius: 'var(--radius-pill)', padding: '5px 12px' }}>
                    <button aria-label={`Decrease quantity of ${it.name}`} onClick={() => onQty(it.key, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--n-700)', display: 'flex' }}><NclIcon.minus /></button>
                    <span style={{ font: 'var(--text-body-sm)', minWidth: 14, textAlign: 'center' }}>{it.qty}</span>
                    <button aria-label={`Increase quantity of ${it.name}`} onClick={() => onQty(it.key, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--n-700)', display: 'flex' }}><NclIcon.plus /></button>
                  </div>
                  <button onClick={() => onRemove(it.key)} style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'var(--text-caption)', color: 'var(--n-500)', textDecoration: 'underline' }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-subtle)' }}>
          {perk && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', marginBottom: 14, borderRadius: 'var(--radius-md)', background: 'var(--surface-accent, #F3E9DA)', border: '1px solid var(--border-subtle)' }}>
              <Figure color="var(--sienna)" style={{ width: 20, height: 28, flexShrink: 0 }} />
              <span style={{ font: 'var(--text-body-sm)', color: 'var(--n-800)' }}><b>$2 flat shipping</b> active · {perkDays} day{perkDays === 1 ? '' : 's'} left</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ font: 'var(--text-body)', color: 'var(--n-900)' }}>Subtotal</span>
            <span style={{ font: 'var(--text-body)', color: 'var(--n-900)', fontWeight: 500 }}>${subtotal}</span>
          </div>
          <p style={{ font: 'var(--text-caption)', color: 'var(--n-500)', margin: '0 0 16px' }}>{perk && subtotal < 75 ? '$2 flat shipping applied at checkout.' : 'Shipping & taxes calculated at checkout.'}{subtotal > 0 ? ' Earns ' + (subtotal * 2).toLocaleString() + ' points.' : ''}</p>
          <Button variant="primary" size="lg" fullWidth disabled={items.length === 0 || checkingOut} onClick={checkout}>{checkingOut ? 'Opening checkout…' : 'Checkout'}</Button>
          {note && <p role="alert" style={{ font: 'var(--text-caption)', color: 'var(--n-600)', margin: '10px 0 0', textAlign: 'center' }}>{note}</p>}
        </div>
      </aside>
    </>
  );
}
window.CartDrawer = CartDrawer;

})();

;(()=>{
// Welcome scratch-off popup — join non. circle, reveal $2 flat shipping for 30 days.
// Single warm panel, no photography: the NON shrug character hosts it, floating
// over a sienna glow with drifting sparkles. Card foil is brand metal + shimmer.
const { Button } = window.NonchalantDesignSystem_440cc0;

const NCL_POPUP_CSS = `
@keyframes nclpFloat { 0%,100% { transform: translateY(0) rotate(-2.2deg); } 50% { transform: translateY(-9px) rotate(2.2deg); } }
@keyframes nclpEnter { 0% { opacity:0; transform: translateY(10px) scale(.9); } 60% { opacity:1; } 100% { opacity:1; transform: none; } }
@keyframes nclpBounce { 0% { transform: translateY(0) scale(.85); } 45% { transform: translateY(-16px) scale(1.06); } 70% { transform: translateY(2px) scale(.98); } 100% { transform: translateY(0) scale(1); } }
@keyframes nclpTwinkle { 0%,100% { opacity:.15; transform: scale(.7) rotate(0deg); } 50% { opacity:1; transform: scale(1.12) rotate(18deg); } }
@keyframes nclpShimmer { 0% { transform: translateX(-140%) skewX(-18deg); } 100% { transform: translateX(240%) skewX(-18deg); } }
@keyframes nclpGlow { 0%,100% { opacity:.55; } 50% { opacity:.9; } }
@keyframes nclpPrize { 0% { opacity:0; transform: scale(.82); } 100% { opacity:1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .nclp-float, .nclp-enter, .nclp-bounce, .nclp-tw, .nclp-shim, .nclp-glow { animation: none !important; }
}`;

const NCL_SPARKS = [
  { top: '14%', left: '16%', s: 13, d: 0, dur: 2.8 },
  { top: '26%', left: '80%', s: 10, d: .6, dur: 3.4 },
  { top: '62%', left: '10%', s: 9, d: 1.1, dur: 3.0 },
  { top: '70%', left: '86%', s: 14, d: .3, dur: 2.6 },
  { top: '8%',  left: '52%', s: 8, d: 1.6, dur: 3.6 },
];

function RewardsPopup({ open, onClose, onClaim }) {
  const [stage, setStage] = React.useState('scratch'); // scratch | form | done
  const [email, setEmail] = React.useState('');
  const [err, setErr] = React.useState('');
  const mobile = window.useIsMobile(620);
  const canvasRef = React.useRef(null);
  const wrapRef = React.useRef(null);

  React.useEffect(() => { if (open) { setStage('scratch'); setEmail(''); setErr(''); } }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  React.useEffect(() => {
    if (!open || stage !== 'scratch') return;
    const canvas = canvasRef.current, wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = wrap.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    if (!W || !H) return;
    canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    // Brand-metal foil: clay → sienna → cocoa diagonal sheen.
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#CBAD8B'); g.addColorStop(.5, '#B07C5A'); g.addColorStop(1, '#6E4A34');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // brushed-metal streaks
    ctx.globalAlpha = .10;
    for (let i = 0; i < 26; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#3a2a1e'; ctx.fillRect(0, Math.random() * H, W, 1); }
    ctx.globalAlpha = 1;
    // fine glitter speckle
    for (let i = 0; i < 130; i++) { ctx.fillStyle = Math.random() > .5 ? 'rgba(255,255,255,.6)' : 'rgba(255,240,224,.35)'; ctx.fillRect(Math.random() * W, Math.random() * H, 1.6, 1.6); }
    ctx.fillStyle = 'rgba(255,252,247,.94)';
    ctx.font = '600 13px Archivo, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', W / 2, H / 2 + 4);
    ctx.textAlign = 'left';
    let drawing = false, revealed = false, checkT = 0;
    const pt = (e) => { const r = canvas.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return { x: t.clientX - r.left, y: t.clientY - r.top }; };
    const scratch = (x, y) => { ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x, y, 28, 0, 7); ctx.fill(); };
    const progress = () => { const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data; let clear = 0, n = 0; for (let i = 3; i < d.length; i += 80) { n++; if (d[i] === 0) clear++; } return n ? clear / n : 0; };
    const reveal = () => { if (revealed) return; if (progress() > 0.5) { revealed = true; canvas.style.transition = 'opacity .45s ease'; canvas.style.opacity = '0'; setTimeout(() => setStage('form'), 440); } };
    const down = (e) => { drawing = true; const { x, y } = pt(e); scratch(x, y); e.preventDefault(); };
    const move = (e) => { if (!drawing) return; const { x, y } = pt(e); scratch(x, y); if (Date.now() - checkT > 130) { checkT = Date.now(); reveal(); } e.preventDefault(); };
    const up = () => { if (drawing) { drawing = false; reveal(); } };
    canvas.addEventListener('mousedown', down); canvas.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
    canvas.addEventListener('touchstart', down, { passive: false }); canvas.addEventListener('touchmove', move, { passive: false }); window.addEventListener('touchend', up);
    return () => {
      canvas.removeEventListener('mousedown', down); canvas.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up);
      canvas.removeEventListener('touchstart', down); canvas.removeEventListener('touchmove', move); window.removeEventListener('touchend', up);
    };
  }, [open, stage]);

  if (!open) return null;

  const submit = () => {
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { setErr('Enter a valid email.'); return; }
    onClaim(v); setStage('done');
  };

  const pad = mobile ? '26px 24px 30px' : '34px 40px 40px';
  const stageH = mobile ? 108 : 132;
  const figW = mobile ? 60 : 74;

  // The NON character stage — hosts every step; bounces when the perk lands.
  const charAnim = stage === 'done' ? 'nclp-bounce' : 'nclp-enter';
  const characterStage = (
    <div style={{ position: 'relative', height: stageH, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: mobile ? 4 : 8 }}>
      <div className="nclp-glow" style={{ position: 'absolute', width: stageH * 2, height: stageH * 1.4, borderRadius: '50%', background: 'radial-gradient(circle, rgba(176,124,90,.6) 0%, rgba(176,124,90,0) 70%)', animation: 'nclpGlow 4s var(--ease-standard, ease) infinite', pointerEvents: 'none' }} />
      {NCL_SPARKS.map((sp, i) => (
        <span key={i} className="nclp-tw" style={{ position: 'absolute', top: sp.top, left: sp.left, fontSize: sp.s, color: i % 2 ? 'var(--fawn)' : 'var(--clay)', animation: `nclpTwinkle ${sp.dur}s ease-in-out ${sp.d}s infinite`, pointerEvents: 'none', textShadow: '0 0 8px rgba(216,185,155,.5)' }}>✦</span>
      ))}
      <div key={stage} className={charAnim} style={{ animation: `${stage === 'done' ? 'nclpBounce .7s var(--ease-out, ease)' : 'nclpEnter .5s var(--ease-out, ease)'}` }}>
        <div className="nclp-float" style={{ animation: 'nclpFloat 4.5s ease-in-out infinite' }}>
          <Figure color="var(--fawn)" style={{ width: figW, height: figW * 1.38, filter: 'drop-shadow(0 10px 18px rgba(0,0,0,.4))' }} />
        </div>
      </div>
    </div>
  );

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(20,16,12,.66)', backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: mobile ? 14 : 24, animation: 'nclFade .3s ease' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', width: '100%', maxWidth: mobile ? 380 : 452, maxHeight: '94vh', overflowY: 'auto', borderRadius: 'var(--radius-lg)', color: '#fff', textAlign: 'center', boxShadow: 'var(--shadow-lg)', background: 'radial-gradient(150% 90% at 50% -8%, #4E3A2C 0%, rgba(78,58,44,0) 52%), linear-gradient(180deg, #2B2722 0%, #17130F 100%)', animation: 'nclPop .4s var(--ease-out)' }}>
        <style>{NCL_POPUP_CSS}</style>
        {/* warm rim */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: 'var(--radius-lg)', border: '1px solid rgba(216,185,155,.16)', pointerEvents: 'none' }} />

        <button onClick={onClose} aria-label="Close" style={{ position: 'absolute', top: 12, right: 12, zIndex: 3, width: 34, height: 34, borderRadius: 999, border: 'none', cursor: 'pointer', background: 'rgba(255,255,255,.12)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><NclIcon.close /></button>

        <div style={{ position: 'relative', padding: pad, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--fawn)', marginBottom: 2 }}>non. circle · welcome</div>

          {characterStage}

          {stage === 'scratch' && (
            <>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mobile ? 30 : 38, lineHeight: 1, letterSpacing: '-.02em', margin: '0 0 8px' }}>A little something.</h2>
              <p style={{ font: 'var(--text-body-sm)', color: 'rgba(255,255,255,.72)', margin: '0 0 20px', maxWidth: 300 }}>Scratch the card. we’re not one for hard sells — but this one’s worth it.</p>
              <div ref={wrapRef} style={{ position: 'relative', width: '100%', height: mobile ? 150 : 168, borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'linear-gradient(150deg, var(--sand), var(--fawn))', userSelect: 'none', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
                {/* ticket notches */}
                <span style={{ position: 'absolute', left: -8, top: '50%', width: 16, height: 16, transform: 'translateY(-50%)', borderRadius: '50%', background: '#1B1712' }} />
                <span style={{ position: 'absolute', right: -8, top: '50%', width: 16, height: 16, transform: 'translateY(-50%)', borderRadius: '50%', background: '#1B1712' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', animation: 'nclpPrize .5s var(--ease-out) both' }}>
                  <div style={{ font: 'var(--text-eyebrow)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--sienna)' }}>You unlocked</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: mobile ? 36 : 44, color: 'var(--n-900)', lineHeight: 1, margin: '4px 0 2px' }}>$2 shipping</div>
                  <div style={{ font: 'var(--text-caption)', color: 'var(--n-600)', letterSpacing: '.04em' }}>flat rate · 30 days</div>
                </div>
                <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, cursor: 'crosshair', touchAction: 'none' }} />
                {/* shimmer sweep to invite scratching */}
                <div className="nclp-shim" style={{ position: 'absolute', top: 0, left: 0, width: '35%', height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)', animation: 'nclpShimmer 2.8s ease-in-out infinite', mixBlendMode: 'screen', pointerEvents: 'none' }} />
              </div>
              <div style={{ font: 'var(--text-caption)', color: 'rgba(255,255,255,.5)', marginTop: 12 }}>Drag to scratch ✦</div>
            </>
          )}

          {stage === 'form' && (
            <>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mobile ? 27 : 33, lineHeight: 1.03, letterSpacing: '-.02em', margin: '0 0 8px' }}>You unlocked<br />$2 flat shipping.</h2>
              <p style={{ font: 'var(--text-body-sm)', color: 'rgba(255,255,255,.74)', margin: '0 0 20px', lineHeight: 1.55, maxWidth: 320 }}>Join non. circle and it’s yours on every order for 30 days. We’ll only email when it’s worth it.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 320 }}>
                <input value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} type="email" placeholder="you@email.com" style={{ width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 'var(--radius-pill)', border: '1px solid rgba(255,255,255,.28)', background: 'rgba(255,255,255,.06)', color: '#fff', font: 'var(--text-body)', outline: 'none', textAlign: 'center' }} />
                {err && <span style={{ font: 'var(--text-caption)', color: '#F3B4A0' }}>{err}</span>}
                <Button variant="primary" size="lg" fullWidth onClick={submit}>Activate my perk</Button>
              </div>
              <button onClick={onClose} style={{ marginTop: 14, background: 'none', border: 'none', cursor: 'pointer', font: 'var(--text-caption)', color: 'rgba(255,255,255,.5)', textDecoration: 'underline' }}>No thanks, I’ll pay full shipping</button>
            </>
          )}

          {stage === 'done' && (
            <>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mobile ? 29 : 35, lineHeight: 1, letterSpacing: '-.02em', margin: '0 0 8px' }}>You’re in.</h2>
              <p style={{ font: 'var(--text-body-sm)', color: 'rgba(255,255,255,.74)', margin: '0 0 20px', maxWidth: 300 }}>$2 flat shipping is active for 30 days. It’ll apply automatically at checkout.</p>
              <Button variant="primary" size="lg" onClick={onClose}>Start shopping</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
window.RewardsPopup = RewardsPopup;

})();

;(()=>{
// Post-purchase "thank you" screen + the Secure Fit Vault (encrypted height/weight,
// sealed with a vault-door + gold lock-and-chain animation). Reduced-motion users
// get an instant green confirmation instead.
const NCL_VAULT_CSS = `
@keyframes tyIn { from { opacity:0; } to { opacity:1; } }
@keyframes tyRise { 0% { opacity:0; transform: translateY(22px) scale(.97);} 100% { opacity:1; transform:none; } }
@keyframes tyDoorL { 0% { transform: translateX(-101%);} 100% { transform: translateX(0);} }
@keyframes tyDoorR { 0% { transform: translateX(101%);} 100% { transform: translateX(0);} }
@keyframes tyLock { 0% { opacity:0; transform: translateY(-46px) scale(.55) rotate(-10deg);} 62% { opacity:1; transform: translateY(5px) scale(1.06) rotate(0);} 100% { opacity:1; transform: translateY(0) scale(1);} }
@keyframes tyChain { 0% { opacity:0; transform: translateY(-26px);} 100% { opacity:1; transform: translateY(0);} }
@keyframes tyShake { 0%,100% { transform: translateX(0);} 20% { transform: translateX(-4px);} 40% { transform: translateX(4px);} 60% { transform: translateX(-2px);} 80% { transform: translateX(2px);} }
@keyframes tyGlow { 0% { box-shadow: 0 0 0 rgba(212,175,90,0);} 100% { box-shadow: 0 0 26px rgba(212,175,90,.45);} }
@keyframes tyCheck { 0% { opacity:0; transform: scale(.5);} 60% { opacity:1; transform: scale(1.18);} 100% { opacity:1; transform: scale(1);} }
@keyframes tyScram { 0%,100% { opacity:.5; } 50% { opacity:1; } }
@media (prefers-reduced-motion: reduce) {
  .ty-anim { animation: none !important; }
}`;

function VaultLock({ gold }) {
  return (
    <svg width="72" height="72" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M20 30 V22 a12 12 0 0 1 24 0 V30" fill="none" stroke={gold} strokeWidth="5" strokeLinecap="round" />
      <rect x="13" y="30" width="38" height="27" rx="5" fill={gold} stroke="#93692C" strokeWidth="2" />
      <rect x="13" y="30" width="38" height="10" rx="5" fill="rgba(255,255,255,.22)" />
      <circle cx="32" cy="42" r="4" fill="#5A3E1B" />
      <rect x="30.4" y="44" width="3.2" height="8" rx="1.6" fill="#5A3E1B" />
    </svg>
  );
}

function ThankYou({ open, earned, onNav, onClose }) {
  const [vault, setVault] = React.useState(true);
  const [phase, setPhase] = React.useState('form'); // form | locking | done
  const [ht, setHt] = React.useState('');
  const [wt, setWt] = React.useState('');
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  React.useEffect(() => { if (open) { setVault(true); setPhase('form'); setHt(''); setWt(''); } }, [open]);
  React.useEffect(() => {
    if (phase !== 'locking') return;
    const t = setTimeout(() => setPhase('done'), reduce ? 350 : 2500);
    return () => clearTimeout(t);
  }, [phase, reduce]);
  if (!open) return null;

  const gold = '#D9B45A';
  const submit = () => {
    if (!ht.trim() || !wt.trim()) return;
    try { localStorage.setItem('ncl-fit', JSON.stringify({ ht: ht.trim(), wt: wt.trim(), at: Date.now() })); } catch (e) {}
    setPhase('locking');
  };
  const inputStyle = { width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 8, border: '1px solid rgba(217,180,90,.35)', background: 'rgba(0,0,0,.35)', color: '#F3E7CE', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 15, letterSpacing: '.04em', outline: 'none' };
  const label = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 10.5, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(217,180,90,.85)', marginBottom: 7, display: 'block' };
  const doorBase = { position: 'absolute', top: 0, height: '100%', width: '51%', background: 'linear-gradient(145deg, #46433E 0%, #23211D 55%, #34312B 100%)', zIndex: 2 };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 95, background: 'radial-gradient(120% 90% at 50% 0%, #2A2620 0%, #14100C 60%, #0C0A07 100%)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24, overflowY: 'auto', animation: 'tyIn .4s ease' }}>
      <style>{NCL_VAULT_CSS}</style>

      <div style={{ maxWidth: 620, margin: 'auto 0', paddingTop: 40, paddingBottom: 40 }}>
        <div style={{ font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.3em', textTransform: 'uppercase', color: gold, marginBottom: 22 }}>Order confirmed</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(38px, 8vw, 76px)', lineHeight: .98, letterSpacing: '.005em', textTransform: 'uppercase', margin: 0, textWrap: 'balance' }}>Thank you for your purchase</h1>
        <p style={{ font: 'var(--text-body)', color: 'rgba(255,255,255,.72)', margin: '22px auto 0', maxWidth: 440, textWrap: 'pretty' }}>
          It’s pressed the moment you order and on its way.{earned > 0 ? ' You just earned ' + earned.toLocaleString() + ' points.' : ''} A receipt is headed to your inbox.
        </p>

        {!vault && (
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 34 }}>
            <button onClick={() => { onClose(); onNav('home'); }} style={{ appearance: 'none', cursor: 'pointer', border: 'none', background: '#fff', color: 'var(--n-900)', padding: '14px 26px', borderRadius: 'var(--radius-pill)', font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 600 }}>Continue shopping</button>
            <button onClick={() => { onClose(); onNav('rewards'); }} style={{ appearance: 'none', cursor: 'pointer', border: '1px solid rgba(255,255,255,.4)', background: 'transparent', color: '#fff', padding: '14px 26px', borderRadius: 'var(--radius-pill)', font: 'var(--text-eyebrow)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase' }}>View rewards</button>
          </div>
        )}
      </div>

      {/* Secure Fit Vault */}
      {vault && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 96, background: 'rgba(8,6,4,.72)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div className="ty-anim" style={{ width: '100%', maxWidth: 384, background: 'linear-gradient(180deg, #191510 0%, #120E0A 100%)', border: '1px solid rgba(217,180,90,.4)', borderRadius: 'var(--radius-lg)', boxShadow: '0 30px 80px rgba(0,0,0,.6)', padding: 26, animation: 'tyRise .45s var(--ease-out, ease) both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 999, background: phase === 'done' ? '#5FBF7A' : gold, boxShadow: '0 0 8px ' + (phase === 'done' ? '#5FBF7A' : gold) }} />
              <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 11.5, letterSpacing: '.2em', textTransform: 'uppercase', color: gold }}>Secure Fit Vault</span>
            </div>
            <p style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 11.5, lineHeight: 1.6, color: 'rgba(243,231,206,.62)', margin: '0 0 18px' }}>
              Drop your measurements once and we’ll seal them — encrypted, for your fit only. Never shared, never sold.
            </p>

            {/* Vault window */}
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 10, minHeight: 176, border: '1px solid rgba(217,180,90,.22)', background: 'rgba(0,0,0,.28)', padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {phase === 'form' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <span style={label}>Height</span>
                    <input value={ht} onChange={(e) => setHt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} placeholder={'5\u20329\u2033  /  175cm'} style={inputStyle} />
                  </div>
                  <div>
                    <span style={label}>Weight</span>
                    <input value={wt} onChange={(e) => setWt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} placeholder="160 lb  /  73 kg" style={inputStyle} />
                  </div>
                </div>
              )}

              {phase !== 'form' && (
                <React.Fragment>
                  {/* ciphertext behind the doors */}
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: '.14em', color: 'rgba(217,180,90,.5)', animation: 'tyScram 1s linear infinite' }}>◍ ⌗ ▓ ✶ ◍ ⌗ ▓</div>
                  {/* vault doors */}
                  <div className="ty-anim" style={{ ...doorBase, left: 0, animation: 'tyDoorL .6s var(--ease-out, ease) both', borderRight: '1px solid rgba(0,0,0,.5)' }}>
                    <div style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', width: 3, height: '58%', borderRadius: 3, background: 'rgba(255,255,255,.10)' }} />
                  </div>
                  <div className="ty-anim" style={{ ...doorBase, right: 0, animation: 'tyDoorR .6s var(--ease-out, ease) both' }}>
                    <div style={{ position: 'absolute', left: 6, top: '50%', transform: 'translateY(-50%)', width: 3, height: '58%', borderRadius: 3, background: 'rgba(255,255,255,.10)' }} />
                  </div>
                  {/* chain across the seam */}
                  <div className="ty-anim" style={{ position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 3, display: 'flex', justifyContent: 'center', gap: 2, animation: 'tyChain .5s ease .5s both' }}>
                    {Array.from({ length: 11 }).map((_, i) => (
                      <span key={i} style={{ width: 15, height: 22, borderRadius: 6, border: '3px solid ' + gold, background: 'linear-gradient(180deg, rgba(255,255,255,.35), rgba(0,0,0,.15))', marginLeft: i ? -6 : 0, boxShadow: '0 1px 2px rgba(0,0,0,.4)' }} />
                    ))}
                  </div>
                  {/* lock (or check when done) */}
                  <div className="ty-anim" style={{ position: 'absolute', inset: 0, zIndex: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: phase === 'done' ? 'tyShake .4s ease' : 'tyLock .7s var(--ease-out, ease) .55s both' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      {phase === 'done' ? (
                        <React.Fragment>
                          <span className="ty-anim" style={{ width: 62, height: 62, borderRadius: 999, background: '#2E7D46', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', animation: 'tyCheck .5s var(--ease-out, ease) both', boxShadow: '0 0 22px rgba(95,191,122,.5)' }}>
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                          </span>
                          <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: '.18em', textTransform: 'uppercase', color: '#8FD8A3' }}>Sealed &amp; encrypted</span>
                        </React.Fragment>
                      ) : (
                        <div style={{ animation: 'tyGlow 1.2s ease 1.1s infinite alternate', borderRadius: 999 }}><VaultLock gold={gold} /></div>
                      )}
                    </div>
                  </div>
                </React.Fragment>
              )}
            </div>

            {/* action */}
            <div style={{ marginTop: 18 }}>
              {phase === 'form' && (
                <React.Fragment>
                  <button onClick={submit} disabled={!ht.trim() || !wt.trim()} style={{ width: '100%', appearance: 'none', cursor: ht.trim() && wt.trim() ? 'pointer' : 'not-allowed', border: 'none', borderRadius: 'var(--radius-pill)', padding: '14px 20px', fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 600, background: ht.trim() && wt.trim() ? gold : 'rgba(217,180,90,.28)', color: ht.trim() && wt.trim() ? '#1A1206' : 'rgba(243,231,206,.5)' }}>Encrypt &amp; lock ▸</button>
                  <button onClick={() => setVault(false)} style={{ width: '100%', marginTop: 10, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: '.1em', color: 'rgba(243,231,206,.45)' }}>skip for now</button>
                </React.Fragment>
              )}
              {phase === 'locking' && (
                <div style={{ textAlign: 'center', fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(217,180,90,.8)' }}>Encrypting &amp; sealing…</div>
              )}
              {phase === 'done' && (
                <button onClick={() => setVault(false)} style={{ width: '100%', appearance: 'none', cursor: 'pointer', border: 'none', borderRadius: 'var(--radius-pill)', padding: '14px 20px', fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 600, background: '#fff', color: 'var(--n-900)' }}>Done ▸</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
window.ThankYou = ThankYou;

})();

;(()=>{
function safeHash(){try{return decodeURIComponent(location.hash.slice(1))}catch{return ''}}
// App orchestrator — hash-routed so browser back/forward stay in sync.
function parseHash() {
  const h = safeHash();
  if (h === 'admin') return { page: 'admin', arg: null };
  if (h === 'rewards') return { page: 'rewards', arg: null };
  if (h.indexOf('c/') === 0) return { page: 'collection', arg: h.slice(2) };
  if (h.indexOf('p/') === 0) {
    const requestedId = h.slice(2);
    const id = ['slate-zip-up', 'pink-zip-up'].includes(requestedId) ? 'foreign-zip-up' : requestedId;
    const p = (window.NCL_DATA.products || []).find((x) => String(x.id) === id);
    if(p && h==='p/pink-zip-up')return {page:'product',arg:{...p,colors:[...p.colors].sort((a,b)=>Number(b.name==='Pink')-Number(a.name==='Pink'))}};return p ? { page: 'product', arg: p } : { page: 'home', arg: null };
  }
  return { page: 'home', arg: null };
}

function App() {
  const [route, setRoute] = React.useState(parseHash);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [cart, setCart] = React.useState(()=>{try{const bag=JSON.parse(localStorage.getItem('ncl-bag-v1'));return Array.isArray(bag)&&bag.every(x=>x&&window.NCL_DATA.products.some(p=>p.id===x.id&&p.price===x.price)&&typeof x.priceNum==='number'&&Number.isInteger(x.qty)&&x.qty>0)?bag:[]}catch{return []}});
  React.useEffect(()=>{try{localStorage.setItem('ncl-bag-v1',JSON.stringify(cart))}catch{}},[cart]);
  const [, setRev] = React.useState(0);
  const [points, setPoints] = React.useState(() => { try { return parseInt(localStorage.getItem('ncl-points'), 10) || 0; } catch (e) { return 0; } });
  const [earned, setEarned] = React.useState(0);
  const [popupOpen, setPopupOpen] = React.useState(false);
  const [thanks, setThanks] = React.useState(false);

  React.useEffect(() => {
    let seen = false; try { seen = !!localStorage.getItem('ncl-popup-v1-seen'); } catch (e) {}
    if (seen || parseHash().page === 'admin') return;
    const t = setTimeout(() => setPopupOpen(true), 30000);
    return () => clearTimeout(t);
  }, []);
  const closePopup = () => { try { localStorage.setItem('ncl-popup-v1-seen', '1'); } catch (e) {} setPopupOpen(false); };
  const claimPerk = (email) => { window.NCLPerk.activate(email); try { localStorage.setItem('ncl-popup-v1-seen', '1'); } catch (e) {} window.pin('lead', { lead_type: 'Newsletter' }); window.pin('signup', {}); setRev((r) => r + 1); };

  React.useEffect(() => {
    try {
      if (route.page === 'product' && route.arg) window.pin('pagevisit', { product_name: route.arg.name });
      else if (route.page === 'collection') window.pin('viewcategory', { category: route.arg || 'New' });
    } catch (e) {}
  }, [route]);

  React.useEffect(() => {
    try {
      const qs = new URLSearchParams(location.search);
      const ok = qs.has('success') || qs.has('paid') || qs.has('session_id') || qs.get('checkout') === 'success';
      const canceled = qs.has('canceled') || qs.has('cancelled');
      if (canceled) {
        localStorage.removeItem('ncl-pending-points');
        history.replaceState(null, '', location.pathname + location.hash);
      } else if (ok) {
        const pending = parseInt(localStorage.getItem('ncl-pending-points'), 10) || 0;
        if (pending > 0) {
          const np = (parseInt(localStorage.getItem('ncl-points'), 10) || 0) + pending;
          localStorage.setItem('ncl-points', String(np));
          localStorage.removeItem('ncl-pending-points');
          setPoints(np); setEarned(pending);
        }
        try {
          var val = pending > 0 ? Math.round((pending / 2) * 100) / 100 : undefined;
          var qty = parseInt(localStorage.getItem('ncl-pending-qty'), 10) || 0;
          var eid = localStorage.getItem('ncl-pending-eventid') || '';
          localStorage.removeItem('ncl-pending-qty');
          localStorage.removeItem('ncl-pending-eventid');
          var co = {};
          if (val != null) { co.value = val; co.currency = 'USD'; }
          if (qty > 0) co.order_quantity = qty;
          if (eid) co.event_id = eid;
          window.pin('checkout', co);
        } catch (e) {}
        setThanks(true); setCart([]);
        history.replaceState(null, '', location.pathname + location.hash);
      }
    } catch (e) {}
  }, []);

  React.useEffect(() => {
    const onChange = () => {
      if ((location.hash || '').startsWith('#p/')) setRoute(parseHash());
      setRev((r) => r + 1);
    };
    const onHash = () => { setRoute(parseHash()); window.scrollTo(0, 0); };
    window.addEventListener('ncl-change', onChange);
    window.addEventListener('hashchange', onHash);
    return () => { window.removeEventListener('ncl-change', onChange); window.removeEventListener('hashchange', onHash); };
  }, []);

  const onNav = (page, arg) => {
    const target = page === 'admin' ? 'admin'
      : page === 'rewards' ? 'rewards'
      : page === 'collection' ? 'c/' + encodeURIComponent(arg || 'New')
      : page === 'product' ? 'p/' + (arg?.id==='foreign-zip-up' && arg.colors?.[0]?.name==='Pink' ? 'pink-zip-up' : arg?.id)
      : '';
    const cur = safeHash();
    if (cur === target) { setRoute(parseHash()); window.scrollTo(0, 0); return; }
    location.hash = target;
  };
  const addToCart = (p, opts) => {
    const o = opts || {};
    const key = p.id + '-' + Date.now();
    const priceNum = parseInt(p.price.replace(/\D/g, '')) || 0;
    setCart((c) => [...c, { key, id: p.id, name: p.name, price: p.price, priceNum, fill: o.fill || p.fill, img: o.img !== undefined ? o.img : p.img, color: o.color || p.colors[0].name, size: o.size || 'M', qty: 1 }]);
    window.pin('addtocart', { value: priceNum, order_quantity: 1, currency: 'USD' });
    setCartOpen(true);
  };
  const onQty = (key, d) => setCart((c) => c.map((it) => it.key === key ? { ...it, qty: Math.max(1, it.qty + d) } : it));
  const onRemove = (key) => setCart((c) => c.filter((it) => it.key !== key));
  const count = cart.reduce((s, it) => s + it.qty, 0);
  const admin = route.page === 'admin';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-page)', display: 'flex', flexDirection: 'column' }}>
      <Announcement />
      {earned > 0 && (
        <div style={{ background: 'var(--success, #3E6B4C)', color: '#fff', textAlign: 'center', padding: '10px 16px', font: 'var(--text-body-sm)' }}>
          Order confirmed — you earned {earned.toLocaleString()} points.{' '}
          <button onClick={() => { setEarned(0); onNav('rewards'); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', font: 'inherit', textDecoration: 'underline', padding: 0 }}>View rewards</button>
        </div>
      )}
      <Nav onNav={onNav} onCart={() => setCartOpen(true)} cartCount={count} active={route.page === 'collection' ? route.arg : (route.page === 'rewards' ? 'rewards' : null)} />
      <main style={{ flex: 1 }}>
        {admin ? <Admin onNav={onNav} /> : <>
          {route.page === 'home' && <Home onNav={onNav} onAdd={addToCart} />}
          {route.page === 'collection' && <Collection title={route.arg || 'New'} onNav={onNav} />}
          {route.page === 'rewards' && <Rewards points={points} onNav={onNav} />}
          {route.page === 'product' && <Product product={route.arg} onAdd={addToCart} onNav={onNav} />}
        </>}
      </main>
      <Footer onNav={onNav} />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onQty={onQty} onRemove={onRemove} onNav={onNav} />
      <RewardsPopup open={popupOpen} onClose={closePopup} onClaim={claimPerk} />
      <ThankYou open={thanks} earned={earned} onNav={onNav} onClose={() => setThanks(false)} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);

})();
