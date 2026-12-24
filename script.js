// ১. প্রাথমিক প্রোডাক্ট ডাটা
const defaultProducts = [
    { id: 1, name: "স্বর্ণের আংটি", category: "আংটি", image: "https://via.placeholder.com/300?text=Gold+Ring", desc: "২২ ক্যারেট খাঁটি স্বর্ণের আংটি, চমৎকার ফিনিশিং।" },
    { id: 2, name: "হীরা পাথর", category: "পাথর", image: "https://via.placeholder.com/300?text=Diamond+Stone", desc: "প্রাকৃতিক আসল হীরা পাথর।" },
    { id: 3, name: "রূপার নূপুর", category: "রূপা", image: "https://via.placeholder.com/300?text=Silver+Nupur", desc: "খাঁটি রূপার তৈরি আকর্ষণীয় নূপুর।" },
    { id: 4, name: "নেকলেস বক্স", category: "বক্স", image: "https://via.placeholder.com/300?text=Necklace+Box", desc: "গলার হার রাখার ভেলভেট বক্স।" },
    { id: 5, name: "সোনার নেকলেস", category: "নেকলেস", image: "https://via.placeholder.com/300?text=Gold+Necklace", desc: "আকর্ষণীয় ডিজাইনের সোনার নেকলেস।" },
    { id: 6, name: "সোনার নাকফুল", category: "নাকফুল", image: "https://via.placeholder.com/300?text=Gold+Nakpul", desc: "সুন্দর ও সুক্ষ্ম কারুকাজের সোনার নাকফুল।" },
    { id: 7, name: "সোনার চেইন", category: "সোনার গহনা", image: "https://via.placeholder.com/300?text=Gold+Chain", desc: "খাঁটি ২২ ক্যারেটের সোনার চেইন।" },
    { id: 8, name: "রূপার ব্রেসলেট", category: "রূপা", image: "https://via.placeholder.com/300?text=Silver+Bracelet", desc: "সুন্দর ডিজাইনের রূপার ব্রেসলেট।" }
];

// LocalStorage চেক করা
let currentProducts = JSON.parse(localStorage.getItem('mollah_products_v3'));
if (!currentProducts || currentProducts.length === 0) {
    localStorage.setItem('mollah_products_v3', JSON.stringify(defaultProducts));
}

// ২. সাইডবার ও নেভিগেশন মেনু
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        menuToggle.textContent = sidebar.classList.contains('active') ? 'পূর্ববর্তী' : 'মেনু';
    });
}

if (overlay) {
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        if (menuToggle) menuToggle.textContent = 'মেনু';
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (sidebar) sidebar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        if (menuToggle) menuToggle.textContent = 'মেনু';
    });
});

// ৩. প্রোডাক্ট প্রদর্শন ও ফিল্টারিং
function displayProducts(filter = 'সকল') {
    const products = JSON.parse(localStorage.getItem('mollah_products_v3')) || defaultProducts;
    const displayArea = document.getElementById('productDisplayArea');
    if (!displayArea) return;

    displayArea.innerHTML = '';

    let filteredProducts = products;
    if (filter !== 'সকল') {
        filteredProducts = products.filter(p => p.category.trim() === filter.trim());
    }

    if (filteredProducts.length === 0) {
        displayArea.innerHTML = `<h3 style="text-align:center; margin: 40px 0; color: var(--navy-blue);">"${filter}" ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।</h3>`;
        return;
    }

    const categories = [...new Set(filteredProducts.map(p => p.category))];

    categories.forEach(cat => {
        const catProducts = filteredProducts.filter(p => p.category === cat);
        if (catProducts.length > 0) {
            const catHeader = document.createElement('h2');
            catHeader.className = 'category-head';
            catHeader.textContent = cat;
            displayArea.appendChild(catHeader);

            const grid = document.createElement('div');
            grid.className = 'product-grid';

            catProducts.forEach(prod => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${prod.image}" alt="${prod.name}" onclick="openImageModal(this.src, '${prod.name}')" title="ছবিটি বড় করে দেখতে ট্যাপ করুন">
                    <div class="card-body">
                        <h3>${prod.name}</h3>
                        <p>${prod.desc}</p>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="addToCart(${prod.id})">কার্টে যোগ করুন</button>
                            <button class="btn btn-secondary" onclick="orderNow('${prod.name}')">অর্ডার করুন</button>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
            displayArea.appendChild(grid);
        }
    });
}

function filterCategory(cat, btnElement) {
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    }
    displayProducts(cat);
}

// ৪. ফুল স্ক্রিন ছবি দেখার ফাংশন
function openImageModal(imgSrc, captionText) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('fullImage');
    const caption = document.getElementById('modalCaption');
    
    if (modal && modalImg) {
        modal.style.display = "block";
        modalImg.src = imgSrc;
        if (caption) caption.innerHTML = captionText;
    }
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = "none";
    }
}

// ৫. কার্ট হ্যান্ডলিং
function addToCart(productId) {
    const products = JSON.parse(localStorage.getItem('mollah_products_v3')) || defaultProducts;
    const item = products.find(p => p.id === productId);
    if (!item) return;

    let cart = JSON.parse(localStorage.getItem('mollah_cart')) || [];
    cart.push(item);
    localStorage.setItem('mollah_cart', JSON.stringify(cart));
    updateCartCount();
    alert(item.name + " কার্টে সফলভাবে যোগ করা হয়েছে!");
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('mollah_cart')) || [];
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = cart.length;
}

function orderNow(productName) {
    alert("অর্ডার অনুরোধ পাঠানো হয়েছে: " + productName + "\nপণ্যটি নিশ্চিত করতে অনুগ্রহ করে ০১২২২২২২২২২ নম্বরে কল করুন।");
}

// ৬. কমেন্ট/বার্তা জমা নেওয়ার লজিক
const complaintForm = document.getElementById('complaintForm');
if (complaintForm) {
    complaintForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fname = document.getElementById('fname').value;
        const lname = document.getElementById('lname').value;
        const email = document.getElementById('email').value;
        const complaint = document.getElementById('complaint').value;

        const newComplaint = { 
            id: Date.now(),
            fname: fname, 
            lname: lname, 
            email: email, 
            complaint: complaint, 
            date: new Date().toLocaleDateString('bn-BD') 
        };

        let list = JSON.parse(localStorage.getItem('mollah_complaints')) || [];
        list.push(newComplaint);
        localStorage.setItem('mollah_complaints', JSON.stringify(list));

        alert("আপনার মতামত/অভিযোগ সফলভাবে জমা হয়েছে!");
        complaintForm.reset();
        loadComplaints();
    });
}

// ৭. এডমিন প্যানেল লজিক ও কমেন্ট দেখা
const DEFAULT_ADMIN = {"salt": "14e06f10ae48d01d954e999531950d87", "hash": "ec2d7a1b79b342935fead27a8638590bed0ea9d51ca48cac80b2f9c7749ab922"};
async function pwHash(pass, salt) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
    const bytes = new Uint8Array(salt.match(/../g).map(h => parseInt(h, 16)));
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes, iterations: 200000 }, key, 256);
    return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function loginAdmin() {
    let rec = DEFAULT_ADMIN;
    try {
        const r = await fetch('admin.json', { cache: 'no-store' });
        if (r.ok) rec = await r.json();
        else if (r.status !== 404) throw new Error();
    } catch { alert("ইন্টারনেট সমস্যা, আবার চেষ্টা করুন।"); return; }
    if (await pwHash(document.getElementById('adminPass').value, rec.salt) === rec.hash) {
        document.getElementById('adminAuth').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadAdminProducts();
        loadComplaints();
    } else {
        alert("ভুল পাসওয়ার্ড!");
    }
}

// এডমিন প্যানেলে কমেন্ট ও বার্তা লোড করার মূল ফাংশন
function loadComplaints() {
    const complaints = JSON.parse(localStorage.getItem('mollah_complaints')) || [];
    const container = document.getElementById('complaintsList');
    if (!container) return;

    container.innerHTML = '';

    if (complaints.length === 0) {
        container.innerHTML = '<p style="color:#666; padding:10px;">কোনো অভিযোগ বা বার্তা পাওয়া যায়নি।</p>';
        return;
    }

    complaints.reverse().forEach(c => {
        const div = document.createElement('div');
        div.style.cssText = 'background:#f8f9fa; padding:15px; margin-bottom:12px; border-radius:6px; border-left: 5px solid var(--navy-blue); border: 1px solid #ddd;';
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <h4 style="color:var(--navy-blue); margin:0;">${c.fname} ${c.lname}</h4>
                <small style="color:#777;">${c.date || ''}</small>
            </div>
            <p style="margin-bottom:6px;"><strong>ইমেইল:</strong> <a href="mailto:${c.email}">${c.email}</a></p>
            <p style="background:#fff; padding:10px; border-radius:4px; border:1px solid #eee; margin-bottom:10px;"><strong>বার্তা:</strong> ${c.complaint}</p>
            <button class="btn btn-danger" style="padding:4px 10px; font-size:12px;" onclick="deleteComplaint(${c.id})">মুছে ফেলুন</button>
        `;
        container.appendChild(div);
    });
}

// এডমিন থেকে যেকোনো বার্তা মুছে ফেলার সুবিধা
function deleteComplaint(id) {
    let complaints = JSON.parse(localStorage.getItem('mollah_complaints')) || [];
    complaints = complaints.filter(c => c.id !== id);
    localStorage.setItem('mollah_complaints', JSON.stringify(complaints));
    loadComplaints();
}

// ৮. এডমিনের নতুন প্রোডাক্ট যুক্ত করা
const addProductForm = document.getElementById('addProductForm');
if (addProductForm) {
    addProductForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const title = document.getElementById('prodTitle').value;
        const category = document.getElementById('prodCategory').value;
        const fileInput = document.getElementById('prodImgFile');
        const desc = document.getElementById('prodDesc').value;

        const file = fileInput.files[0];
        if (!file) {
            alert("অনুগ্রহ করে গ্যালারি থেকে একটি ছবি নির্বাচন করুন!");
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = function(event) {
            const img = new Image();
            img.src = event.target.result;

            img.onload = function() {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const maxWidth = 500;
                const scaleFactor = maxWidth / img.width;

                if (img.width > maxWidth) {
                    canvas.width = maxWidth;
                    canvas.height = img.height * scaleFactor;
                } else {
                    canvas.width = img.width;
                    canvas.height = img.height;
                }

                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);

                try {
                    let products = JSON.parse(localStorage.getItem('mollah_products_v3')) || defaultProducts;
                    
                    const newProduct = {
                        id: Date.now(),
                        name: title,
                        category: category,
                        image: compressedBase64,
                        desc: desc
                    };

                    products.push(newProduct);
                    localStorage.setItem('mollah_products_v3', JSON.stringify(products));

                    alert("নতুন পণ্য সফলভাবে সেভ হয়েছে!");
                    addProductForm.reset();
                    displayProducts();
                    loadAdminProducts();

                } catch (error) {
                    alert("ছবিটির সাইজ বেশি বড়! দয়া করে ছোট ছবি নির্বাচন করুন।");
                }
            };
        };
    });
}

function loadAdminProducts() {
    const products = JSON.parse(localStorage.getItem('mollah_products_v3')) || defaultProducts;
    const container = document.getElementById('adminProductList');
    if (!container) return;
    container.innerHTML = '';

    products.forEach(p => {
        const div = document.createElement('div');
        div.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding: 10px; border-bottom:1px solid #ccc;';
        div.innerHTML = `
            <span><strong>${p.name}</strong> (${p.category})</span>
            <button class="btn btn-danger" onclick="deleteProduct(${p.id})">মুছে ফেলুন</button>
        `;
        container.appendChild(div);
    });
}

function deleteProduct(id) {
    let products = JSON.parse(localStorage.getItem('mollah_products_v3')) || defaultProducts;
    products = products.filter(p => p.id !== id);
    localStorage.setItem('mollah_products_v3', JSON.stringify(products));
    displayProducts();
    loadAdminProducts();
}

// ৯. শুরুতে কল হওয়া কাজসমূহ
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartCount();
});

// ===== Advanced update: khoj, cart, WhatsApp order =====
(() => {
const WA = '8801820939719';
const $ = s => document.querySelector(s);
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const read = () => { try { return JSON.parse(localStorage.getItem('mollah_cart')) || []; } catch { return []; } };
const save = c => { localStorage.setItem('mollah_cart', JSON.stringify(c)); updateCartCount(); };
const send = text => window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank');

document.head.append(make('style', { textContent: `
#toast{position:fixed;left:50%;bottom:100px;transform:translateX(-50%);background:#0d1b46;color:#fff;border:1px solid #c9a13b;padding:10px 18px;border-radius:30px;z-index:3000;max-width:90%}
#search{display:block;width:100%;max-width:420px;margin:0 auto 20px;padding:12px 18px;border:2px solid #c9a13b;border-radius:30px;font:inherit}
#cartBox{width:min(440px,92vw);max-height:85vh;margin:auto;border:3px solid #c9a13b;border-radius:12px;padding:18px;color:#0d1b46}
#cartBox::backdrop{background:#000a}
#cartBox .line{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #ddd}
#cartBox .line b{flex:1}#cartBox button{padding:6px 12px}
#cartBox input,#cartBox textarea{width:100%;margin-top:8px;padding:10px;font:inherit}
.product-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}
@media(max-width:600px){.product-grid{gap:6px!important}.card-body{padding:6px!important;font-size:12px}.card-actions{flex-direction:column}.card .btn{padding:6px 2px;font-size:11px}}
` }));

let timer;
const toast = msg => { $('#toast')?.remove(); document.body.append(make('div', { id: 'toast', textContent: msg, role: 'status' })); clearTimeout(timer); timer = setTimeout(() => $('#toast')?.remove(), 2500); };

window.addToCart = id => {
  const p = (JSON.parse(localStorage.getItem('mollah_products_v3')) || defaultProducts).find(x => x.id === id);
  if (p) { save([...read(), p]); toast(p.name + ' কার্টে যোগ হয়েছে'); }
};

const box = make('dialog', { id: 'cartBox' });
document.body.append(box);
function draw() {
  const items = new Map();
  read().forEach(p => items.set(p.id, { ...p, qty: (items.get(p.id)?.qty || 0) + 1 }));
  const rows = [...items.values()].map(p => make('div', { className: 'line' }, make('b', { textContent: p.name }),
    make('button', { type: 'button', textContent: '−', onclick: () => { const c = read(); c.splice(c.findIndex(x => x.id === p.id), 1); save(c); draw(); } }),
    make('span', { textContent: p.qty }),
    make('button', { type: 'button', textContent: '+', onclick: () => { save([...read(), p]); draw(); } })));
  const name = make('input', { placeholder: 'আপনার নাম', required: true });
  const address = make('textarea', { placeholder: 'ঠিকানা', required: true });
  const form = make('form', {}, name, address, make('button', { className: 'btn btn-primary', textContent: 'WhatsApp এ অর্ডার পাঠান' }));
  form.onsubmit = e => { e.preventDefault(); send(`নতুন অর্ডার\n${[...items.values()].map(p => p.name + ' x ' + p.qty).join('\n')}\nনাম: ${name.value}\nঠিকানা: ${address.value}`); };
  box.replaceChildren(make('h2', { textContent: 'আপনার কার্ট' }), ...(rows.length ? [...rows, form] : [make('p', { textContent: 'কার্ট খালি।' })]),
    make('button', { className: 'btn btn-secondary', textContent: 'বন্ধ করুন', onclick: () => box.close() }));
}
document.addEventListener('click', e => {
  if (!e.target.closest('.floating-cart')) return;
  e.preventDefault(); e.stopPropagation(); draw(); box.showModal();
}, true);

window.orderNow = name => send('আমি অর্ডার করতে চাই: ' + name);

const old = $('#complaintForm');
if (old) {
  const form = old.cloneNode(true);
  old.replaceWith(form);
  form.onsubmit = e => { e.preventDefault(); const v = id => $('#' + id).value; send(`অভিযোগ/বার্তা\nনাম: ${v('fname')} ${v('lname')}\nইমেইল: ${v('email')}\n${v('complaint')}`); };
}

const area = $('#productDisplayArea');
if (area) {
  const search = make('input', { id: 'search', type: 'search', placeholder: 'পণ্য খুঁজুন' });
  area.before(search);
  const filter = () => {
    const q = search.value.trim().toLowerCase();
    area.querySelectorAll('.card').forEach(c => c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none');
    area.querySelectorAll('.product-grid').forEach(g => { const none = ![...g.children].some(c => c.style.display !== 'none'); g.style.display = g.previousElementSibling.style.display = none ? 'none' : ''; });
  };
  search.oninput = filter;
  new MutationObserver(filter).observe(area, { childList: true });
}
})();

// ===== সবার জন্য পণ্য: products.json =====
(() => {
const KEY = 'mollah_products_v3';
fetch('products.json', { cache: 'no-store' })
  .then(r => r.ok ? r.text() : null)
  .then(text => {
    if (!text || text === localStorage.getItem('mollah_published')) return;
    if (!Array.isArray(JSON.parse(text))) return;
    localStorage.setItem(KEY, text);
    try { localStorage.setItem('mollah_published', text); } catch {}
    displayProducts();
  })
  .catch(() => {});

const panel = document.getElementById('adminPanel');
if (!panel) return;
const btn = document.createElement('button');
btn.type = 'button';
btn.className = 'btn btn-primary';
btn.textContent = 'সবার জন্য প্রকাশ করুন (products.json ডাউনলোড)';
btn.onclick = () => {
  const data = localStorage.getItem(KEY) || JSON.stringify(defaultProducts);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  a.download = 'products.json';
  a.click();
};
panel.prepend(btn);
})();

// ===== পাসওয়ার্ড বদলানো =====
(() => {
const panel = document.getElementById('adminPanel');
if (!panel) return;
const form = document.createElement('form');
form.innerHTML = '<h3>পাসওয়ার্ড বদলান</h3><input type="password" placeholder="নতুন পাসওয়ার্ড (কমপক্ষ
