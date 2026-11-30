const products=[
 {id:'pork',name:'ก๋วยเตี๋ยวเรือหมูน้ำตก',desc:'หมูนุ่ม น้ำซุปเข้มข้น',price:60,cat:'noodle',emoji:'🍜'},
 {id:'beef',name:'ก๋วยเตี๋ยวเรือเนื้อน้ำตก',desc:'เนื้อแน่น หอมเครื่องเทศ',price:70,cat:'noodle',emoji:'🥩'},
 {id:'stewpork',name:'ก๋วยเตี๋ยวหมูตุ๋น',desc:'หมูตุ๋นนุ่มละมุน',price:65,cat:'noodle',emoji:'🍲'},
 {id:'stewbeef',name:'ก๋วยเตี๋ยวเนื้อตุ๋น',desc:'เนื้อตุ๋นเปื่อยนุ่ม',price:75,cat:'noodle',emoji:'🥘'},
 {id:'crispypork',name:'กากหมูเจียว',desc:'กรอบ หอม เคี้ยวเพลิน',price:20,cat:'side',emoji:'🥓'},
 {id:'meatball',name:'ลูกชิ้นปิ้ง',desc:'น้ำจิ้มรสเด็ด',price:25,cat:'side',emoji:'🍡'},
 {id:'porkrind',name:'แคบหมู',desc:'กรอบอร่อยทุกคำ',price:20,cat:'side',emoji:'🍘'},
 {id:'tea',name:'ชาเย็น',desc:'หวานมัน เย็นชื่นใจ',price:15,cat:'drink',emoji:'🧋'}
];
let cart={};
const money=n=>'฿'+n.toLocaleString('th-TH');
function renderMenu(category='all'){
 const grid=document.getElementById('menuGrid');
 grid.innerHTML=products.filter(p=>category==='all'||p.cat===category).map(p=>`
 <article class="food-card"><div class="food-photo" aria-hidden="true">${p.emoji}</div><div class="food-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="food-bottom"><span class="price">${money(p.price)}</span><button class="add" aria-label="เพิ่ม ${p.name}" onclick="addItem('${p.id}')">+</button></div></div></article>`).join('');
}
document.getElementById('filters').addEventListener('click',e=>{
 const b=e.target.closest('[data-cat]');if(!b)return;
 document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderMenu(b.dataset.cat);
});
function addItem(id,qty=1){cart[id]=(cart[id]||0)+qty;updateCart();const count=document.getElementById('cartCount');count.textContent=Object.values(cart).reduce((a,b)=>a+b,0);}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];updateCart();document.getElementById('cartCount').textContent=Object.values(cart).reduce((a,b)=>a+b,0);}
function updateCart(){
 const entries=Object.entries(cart);const box=document.getElementById('cartItems');
 if(!entries.length){box.innerHTML='<div class="empty">ยังไม่มีสินค้าในตะกร้า 🍜<br>เลือกเมนูที่ชอบแล้วกดปุ่ม + ได้เลย</div>';document.getElementById('cartTotal').textContent=money(0);return;}
 let total=0;box.innerHTML=entries.map(([id,qty])=>{const p=products.find(x=>x.id===id);total+=p.price*qty;return `<div class="cart-row"><div><b>${p.name}</b><br><small style="color:#aaa">${money(p.price)} / ชาม</small></div><div class="qty"><button onclick="changeQty('${id}',-1)">−</button><b>${qty}</b><button onclick="changeQty('${id}',1)">+</button></div><b>${money(p.price*qty)}</b></div>`}).join('');
 document.getElementById('cartTotal').textContent=money(total);
}
function openCart(){updateCart();document.getElementById('cartBackdrop').classList.add('show');}
function closeCart(){document.getElementById('cartBackdrop').classList.remove('show');}
function sendLineOrder(){
 const entries=Object.entries(cart);if(!entries.length){alert('กรุณาเลือกเมนูก่อนสั่งอาหาร');return;}
 let total=0;const lines=entries.map(([id,qty])=>{const p=products.find(x=>x.id===id);total+=p.price*qty;return `• ${p.name} x ${qty} = ${p.price*qty} บาท`;});
 const message=`สวัสดีครับ/ค่ะ ต้องการสั่งอาหารจากร้านคนติด Serv\\n${lines.join('\\n')}\\nรวม ${total} บาท\\n\\nชื่อผู้สั่ง: \\nวิธีรับอาหาร:`;
 window.open('https://line.me/R/msg/text/?'+encodeURIComponent(message),'_blank','noopener');
}
renderMenu();updateCart();
