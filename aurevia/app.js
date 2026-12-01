/* Aurevia Fine Jewelry — clickable prototype (test mode, no real payments) */
const CDN = 'https://www.aureviafinejewelry.com/cdn/shop/';
const PRODUCTS = [
  {id:'oval4',   name:'4.00ct Oval Lab-Grown Diamond Ring', meta:'14K White Gold · E / VVS2 · IGI Certified', price:3850, cat:'engagement', img:CDN+'files/photo-01.jpg?v=1795043304&width=1200'},
  {id:'round3',  name:'3.00ct Round Lab-Grown Diamond Ring', meta:'14K White Gold · F / VVS2 · IGI Certified', price:2990, cat:'engagement', img:CDN+'files/s-l1600_91eaa469-ee34-4734-8699-83e5d850c932.webp?v=1793131735&width=1200'},
  {id:'marq467', name:'4.67ct Marquise Lab-Grown Engagement Ring', meta:'14K Gold · IGI Certified', price:4480, cat:'engagement', img:CDN+'files/s-l1600_126c9fc4-6729-47ed-ade7-e10f1416b4c1.webp?v=1793131930&width=1200'},
  {id:'oval6',   name:'6.00ct Oval Lab-Grown Diamond Ring', meta:'14K Yellow Gold · IGI Certified', price:6450, cat:'engagement', img:CDN+'files/6ct-oval-ebay-photo.jpg?v=1793583667&width=1200'},
  {id:'oval4wg', name:'4.00ct Oval Lab-Grown Ring', meta:'14K White Gold · IGI Certified', price:3690, cat:'engagement', img:CDN+'collections/s-l1600_5ed9fcc8-89cf-4a73-b3d8-aa69561003e1.webp?v=1793158907&width=1200'},
  {id:'eternity',name:'Lab-Grown Half Eternity Band', meta:'14K Yellow Gold', price:1150, cat:'wedding', img:CDN+'files/23432-photo-1.jpg?v=1795829766&width=1200'},
  {id:'grooved', name:'Grooved Wedding Band', meta:'14K Yellow Gold', price:740, cat:'wedding', img:CDN+'files/Aurevia-Reel-Grooved-Band-cover.jpg?v=1794507641&width=1200'},
  {id:'studs1',  name:'1.00ct Lab-Grown Diamond Stud Earrings', meta:'14K White Gold · IGI Certified', price:690, cat:'fine', img:CDN+'files/media-generation-wg-front-0-92000638-5e5f-421e-880b-e789914a5cdf.jpg?v=1795045447&width=1200'},
  {id:'station', name:'Multi-Gem Station Bracelet', meta:'14K Yellow Gold', price:980, cat:'fine', img:CDN+'files/Aurevia-Reel-Multi-Gem-Station-Bracelet-cover.jpg?v=1794507769&width=1200'},
  {id:'cocktail',name:'Three-Stone Cocktail Ring', meta:'14K Yellow Gold · High Jewelry', price:1890, cat:'fine', img:CDN+'files/Aurevia-Reel-Three-Stone-Cocktail-Ring-cover.jpg?v=1794507505&width=1200'},
  {id:'loose030',name:'0.30ct Oval Natural Diamond (Loose)', meta:'J / VVS2 · VG Cut · IGI Certified', price:310, cat:'loose', img:CDN+'files/0.30ct_Oval_Natural_Diamond_Colour_J_Clarity_VVS2_Cut_VG_IGI_Certified.webp?v=1795079256&width=1200'}
];
const LOGOS = {blush:'assets/logo-blush-foot.png', royal:'assets/logo-royal-foot.png', black:'assets/logo-black-foot.png', maroon:'assets/logo-maroon-foot.png', emerald:'assets/logo-blush-foot.png'};
const LOGOS_INK = {blush:'assets/logo-blush-nav.png', royal:'assets/logo-royal-nav.png', black:'assets/logo-black-nav.png', maroon:'assets/logo-maroon-nav.png', emerald:'assets/logo-blush-foot.png'};
const money = n => '$' + n.toLocaleString('en-US');
const qs = k => new URLSearchParams(location.search).get(k);

/* theme */
function setTheme(t){ localStorage.setItem('av_theme', t); document.documentElement.setAttribute('data-theme', t);
  document.querySelectorAll('.themer button').forEach(b=>b.classList.toggle('on', b.dataset.t===t));
  document.querySelectorAll('img.js-logo-h').forEach(i=>i.src=LOGOS_INK[t]);
  document.querySelectorAll('img.js-logo-f').forEach(i=>i.src=LOGOS[t]); }
function theme(){ return localStorage.getItem('av_theme') || 'blush'; }

/* cart */
function cart(){ try{return JSON.parse(localStorage.getItem('av_cart')||'[]')}catch(e){return []} }
function saveCart(c){ localStorage.setItem('av_cart', JSON.stringify(c)); paintCount(); }
function addToCart(id, opts){ const c = cart(); const line = c.find(l=>l.id===id && l.opts===opts);
  if(line){ line.qty++; } else { c.push({id, opts: opts||'', qty:1}); } saveCart(c); location.href='cart.html'; }
function removeLine(i){ const c = cart(); c.splice(i,1); saveCart(c); renderCart(); }
function count(){ return cart().reduce((s,l)=>s+l.qty,0); }
function subtotal(){ return cart().reduce((s,l)=>{const p=PRODUCTS.find(p=>p.id===l.id); return s+(p?p.price*l.qty:0)},0); }
function paintCount(){ document.querySelectorAll('.js-count').forEach(e=>e.textContent=count()); }

/* layout */
function header(active){
  return `<div class="announce">Complimentary insured shipping · Loose diamonds delivered in 24–48 hours across California</div>
  <nav class="nav"><a class="brand" href="index.html"><img class="js-logo-h" src="${LOGOS_INK[theme()]}" alt="Aurevia Fine Jewelry"></a>
  <div class="links">
    <a href="shop.html?cat=engagement">Engagement Rings</a>
    <a href="shop.html?cat=wedding">Wedding Rings</a>
    <a href="shop.html?cat=fine">Fine Jewelry</a>
    <a href="shop.html?cat=loose">Loose Diamonds</a>
    <a href="shop.html">Shop All</a>
  </div>
  <div style="display:flex;gap:14px;align-items:center">
    <a class="cartlink" href="cart.html">Cart <span class="count js-count">0</span></a>
    <a class="btn" href="shop.html?cat=engagement">Design Your Ring</a>
    <button class="burger" aria-label="Menu" onclick="document.querySelector('.nav').classList.toggle('open')"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div></nav>`;
}
function footer(){
  return `<footer><div class="wrap"><div class="cols toprow">
  <div class="brandcol"><span class="logoplate"><img class="js-logo-f" src="${LOGOS[theme()]}" alt="Aurevia Fine Jewelry logo"></span>
  <p style="font-size:13px">Fine jewelry, lab-grown and natural diamonds. Made to order in California.</p></div>
  <div><b>Shop</b><a href="shop.html?cat=engagement">Engagement Rings</a><a href="shop.html?cat=wedding">Wedding Rings</a><a href="shop.html?cat=loose">Loose Diamonds</a><a href="shop.html?cat=fine">Fine Jewelry</a></div></div>
  <div class="cols botrow">
  <div><b>Support</b><a href="#">Shipping &amp; Returns</a><a href="#">30-Day Guarantee</a><a href="#">Financing</a><a href="#">Contact Us</a></div>
  <div><b>Learn</b><a href="#">Lab-Grown vs Natural</a><a href="#">The 4Cs Guide</a><a href="#">Ring Size Guide</a><a href="#">Certificates</a></div></div>
  <div class="legal">© Aurevia Fine Jewelry · California · IGI &amp; GIA certified diamonds · Design prototype for review — pricing shown is sample data; no real orders or payments are processed.</div>
  </div></footer>
  <div class="themer"><span>THEME</span>
  <button class="th-blush" data-t="blush" title="Blush Pink & Gold" aria-label="Blush theme"></button>
  <button class="th-royal" data-t="royal" title="Royal Blue & Gold" aria-label="Royal blue theme"></button>
  <button class="th-black" data-t="black" title="Black & Gold" aria-label="Black theme"></button>
  <button class="th-maroon" data-t="maroon" title="Maroon & Gold" aria-label="Maroon theme"></button>
  <button class="th-emerald" data-t="emerald" title="Emerald, Red & White" aria-label="Emerald theme"></button></div>`;
}
function pcard(p){
  return `<div class="pcard"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
  <div class="t"><b>${p.name}</b><span style="font-size:12.5px;color:var(--soft)">${p.meta}</span>
  <span class="price">${money(p.price)}</span>
  <a class="btn" href="product.html?id=${p.id}">View</a></div></div>`;
}

/* page renderers */
function renderFeatured(){ document.getElementById('featured').innerHTML = PRODUCTS.slice(0,4).map(pcard).join(''); }
function renderShop(){
  const cat = qs('cat'); const titleMap = {engagement:'Engagement Rings', wedding:'Wedding Rings', fine:'Fine Jewelry', loose:'Loose Diamonds'};
  document.getElementById('shoptitle').textContent = titleMap[cat] || 'Shop All';
  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on', (c.dataset.cat||'')===(cat||'')));
  const list = cat ? PRODUCTS.filter(p=>p.cat===cat) : PRODUCTS;
  document.getElementById('plist').innerHTML = list.map(pcard).join('') || '<p class="empty">No items in this collection yet.</p>';
}
function renderPDP(){
  const p = PRODUCTS.find(x=>x.id===qs('id')) || PRODUCTS[0];
  document.getElementById('pdp').innerHTML = `
  <div class="ph"><img src="${p.img}" alt="${p.name}"></div>
  <div class="info"><p style="font-size:12px;letter-spacing:2px;color:var(--goldText);font-weight:600">AUREVIA FINE JEWELRY</p>
  <h1>${p.name}</h1><p class="price">${money(p.price)}</p>
  <p style="color:var(--muted);font-size:14.5px">${p.meta}. Crafted to order in California and shipped fully insured, with the grading certificate and appraisal paperwork in the box.</p>
  <div class="opt"><label>Ring size</label><select id="osize"><option>4</option><option>4.5</option><option>5</option><option>5.5</option><option selected>6</option><option>6.5</option><option>7</option><option>7.5</option><option>8</option></select></div>
  <div class="opt"><label>Metal</label><select id="ometal"><option>14K White Gold</option><option>14K Yellow Gold</option><option>18K Yellow Gold</option><option>Platinum</option></select></div>
  <button class="btn big" style="width:100%" onclick="addToCart('${p.id}', document.getElementById('osize').value + ' / ' + document.getElementById('ometal').value)">Add to Cart</button>
  <table class="spec">
  <tr><td>Certification</td><td>IGI / GIA</td></tr>
  <tr><td>Returns</td><td>30-day money-back guarantee</td></tr>
  <tr><td>Shipping</td><td>Free insured shipping · 24–48hr CA delivery on loose stones</td></tr>
  <tr><td>Financing</td><td>Available at checkout</td></tr></table>
  </div>`;
}
function renderCart(){
  const c = cart(); const box = document.getElementById('cartbox');
  if(!c.length){ box.innerHTML = '<p class="empty">Your cart is empty.</p><p style="text-align:center"><a class="btn" href="shop.html">Continue Shopping</a></p>'; return; }
  box.innerHTML = '<div class="rows">' + c.map((l,i)=>{ const p = PRODUCTS.find(p=>p.id===l.id);
    return `<div class="row"><img src="${p.img}" alt=""><div class="grow"><b style="font-size:14px">${p.name}</b>
    <div style="font-size:12.5px;color:var(--soft)">${l.opts||p.meta} · Qty ${l.qty}</div></div>
    <div style="font-weight:600">${money(p.price*l.qty)}</div><button class="rm" onclick="removeLine(${i})">Remove</button></div>`; }).join('') + '</div>'
  + `<div class="totals"><div class="line"><span>Subtotal</span><span>${money(subtotal())}</span></div>
  <div class="line"><span>Insured shipping</span><span>Free</span></div>
  <div class="line total"><span>Total</span><span>${money(subtotal())}</span></div>
  <a class="btn big" style="display:block;text-align:center;margin-top:14px" href="checkout.html">Proceed to Checkout</a></div>`;
}
function renderCheckout(){
  if(!cart().length){ location.href='cart.html'; return; }
  document.getElementById('sum').innerHTML = cart().map(l=>{ const p=PRODUCTS.find(p=>p.id===l.id);
    return `<div class="line"><span>${p.name} × ${l.qty}</span><span>${money(p.price*l.qty)}</span></div>`; }).join('')
  + `<div class="line"><span>Insured shipping</span><span>Free</span></div><div class="line total"><span>Total</span><span>${money(subtotal())}</span></div>`;
}
function placeOrder(ev){ ev.preventDefault();
  const n = 'AUR-' + Math.floor(10000 + Math.random()*89999);
  localStorage.setItem('av_order', n); localStorage.setItem('av_cart','[]');
  location.href = 'thanks.html'; return false; }
function renderThanks(){ document.getElementById('ordno').textContent = localStorage.getItem('av_order') || 'AUR-00000'; }

/* boot */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('hdr').innerHTML = header();
  document.getElementById('ftr').innerHTML = footer();
  document.documentElement.setAttribute('data-theme', theme());
  document.querySelectorAll('.themer button').forEach(b=>b.addEventListener('click', ()=>setTheme(b.dataset.t)));
  setTheme(theme()); paintCount();
  const page = document.body.dataset.page;
  if(page==='home') renderFeatured();
  if(page==='shop') renderShop();
  if(page==='pdp') renderPDP();
  if(page==='cart') renderCart();
  if(page==='checkout') renderCheckout();
  if(page==='thanks') renderThanks();
});
