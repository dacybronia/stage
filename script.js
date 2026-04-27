
// DATA
const products = [
  {id:1,name:'Grand Ceiling Rose',cat:'ceiling',price:45000,desc:'Classic Victorian-style ceiling rose. Available in 40cm, 60cm, 80cm diameter.',badge:'Bestseller',img:'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80'},
  {id:2,name:'Ornate Cornice Set',cat:'cornice',price:28000,desc:'Elegant egg-and-dart cornice profile. Sold per linear metre, minimum 5m.',badge:'',img:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80'},
  {id:3,name:'Geometric Wall Panel',cat:'panel',price:65000,desc:'Bold hexagonal panel design. Size: 120×60cm. Perfect for feature walls.',badge:'New',img:'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80'},
  {id:4,name:'Floral Ceiling Rose',cat:'ceiling',price:38000,desc:'Delicate floral motif ceiling rose. 50cm diameter. Hand-finished.',badge:'',img:'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&q=80'},
  {id:5,name:'Classic Coving',cat:'cornice',price:18000,desc:'Simple curved coving for a clean, modern finish. Sold per linear metre.',badge:'',img:'https://images.unsplash.com/photo-1600607687644-c7f34b5e0f01?w=600&q=80'},
  {id:6,name:'Art Deco Panel',cat:'panel',price:78000,desc:'Luxurious Art Deco panel with geometric sunburst pattern. 90×90cm.',badge:'Premium',img:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80'},
  {id:7,name:'Custom Ceiling Design',cat:'custom',price:0,desc:'Fully bespoke ceiling design. Priced per project after consultation.',badge:'Custom',img:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80'},
  {id:8,name:'Decorative Beam',cat:'custom',price:55000,desc:'Faux timber-effect gypsum beam. Per linear metre. Multiple finishes available.',badge:'',img:'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80'},
];

const galleryItems = [
  {name:'Grand Hall Rose',cat:'ceiling',desc:'Luxury hotel lobby',img:'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80'},
  {name:'Georgian Cornice',cat:'cornice',desc:'Period property restoration',img:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80'},
  {name:'Hexagonal Feature Wall',cat:'panel',desc:'Modern apartment',img:'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80'},
  {name:'Floral Master Bedroom',cat:'ceiling',desc:'Private villa',img:'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&q=80'},
  {name:'Office Coving',cat:'cornice',desc:'Corporate HQ',img:'https://images.unsplash.com/photo-1600607687644-c7f34b5e0f01?w=600&q=80'},
  {name:'Hotel Suite Panels',cat:'panel',desc:'5-star hotel',img:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80'},
  {name:'Custom Restaurant Design',cat:'custom',desc:'Fine dining interior',img:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80'},
  {name:'Villa Entrance Hall',cat:'custom',desc:'Private residence',img:'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80'},
];

// STATE
let cart = [];
let activeFilter = 'all';

// PAGES
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
  window.scrollTo(0,0);
  if(page==='shop') renderProducts('all');
  if(page==='gallery') renderGallery('all');
}

// PRODUCTS
function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  const items = filter==='all' ? products : products.filter(p=>p.cat===filter);
  grid.innerHTML = items.map(p=>`
      `).join('');
}


function filterGallery(filter, btn) {
  document.querySelectorAll('#gallery .filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery(filter);
}

// CART
function addToCart(id) {
  const p = products.find(x=>x.id===id);
  if(p.price===0){showPage('contact');return;}
  const ex = cart.find(x=>x.id===id);
  if(ex) ex.qty++;
  else cart.push({...p,qty:1});
  updateCart();
  showToast('Added to cart — '+p.name);
}

function updateCart() {
  const count = cart.reduce((a,b)=>a+b.qty,0);
  document.getElementById('cartCount').textContent = count;
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0);
  document.getElementById('cartTotal').textContent = total.toLocaleString()+' RWF';
  const el = document.getElementById('cartItems');
  if(!cart.length){el.innerHTML='<p style="color:var(--muted);font-size:14px;text-align:center;padding:40px 0;">Your cart is empty</p>';return;}
  el.innerHTML = cart.map(item=>`
     `).join('');
}
function filterProducts(filter, btn) {
  document.querySelectorAll('#shop .filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(filter);
}

// GALLERY
function renderGallery(filter) {
  const grid = document.getElementById('galleryGrid');
  const items = filter==='all' ? galleryItems : galleryItems.filter(g=>g.cat===filter);
  grid.innerHTML = items.map(g=>`
  
  
  `).join('');
}

function removeFromCart(id) {
  cart = cart.filter(x=>x.id!==id);
  updateCart();
}

function toggleCart() {
  document.getElementById('cartModal').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}

function checkout() {
  if(!cart.length){showToast('Your cart is empty!');return;}
  showToast('Redirecting to payment...');
  setTimeout(()=>cartViaWhatsApp(),800);
}

function cartViaWhatsApp() {
  const items = cart.map(i=>`• ${i.name} × ${i.qty} = ${(i.price*i.qty).toLocaleString()} RWF`).join('\n');
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0);
  const msg = `Hello GypsoLux! I'd like to order:\n\n${items}\n\nTotal: ${total.toLocaleString()} RWF\n\nPlease confirm availability and delivery details.`;
  window.open('https://wa.me/250788123456?text='+encodeURIComponent(msg),'_blank');
}

// CONTACT
function submitForm() {
  showToast('Message sent! We\'ll reply within 24 hours.');
}

function openWhatsApp() {
  window.open('https://wa.me/250788123456?text=Hello%20GypsoLux!%20I%27d%20like%20to%20discuss%20a%20project.','_blank');
}

// TOAST
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3000);
}

// SCROLL ANIMATIONS
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.1});
document.querySelectorAll('.fade-in').forEach(el=>obs.observe(el));

// INIT
renderProducts('all');
renderGallery('all');