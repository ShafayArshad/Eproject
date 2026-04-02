// --- DATA ---
const productsData = [
    { id: 1, name: "Canon EOS R5", brand: "canon", category: "cameras", price: "389,990", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80", summary: "45MP Full-Frame Mirrorless", features: { sensor: "45MP Full-Frame", video: "8K RAW", af: "1053 pts", iso: "100-51200" } },
    { id: 2, name: "Nikon Z8", brand: "nikon", category: "cameras", price: "349,990", image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=400&q=80", summary: "45.7MP Pro Body", features: { sensor: "45.7MP BSI", video: "8K 30p", af: "493 pts", iso: "64-25600" } },
    { id: 3, name: "Sony A7 IV", brand: "sony", category: "cameras", price: "249,990", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80", summary: "33MP Hybrid Camera", features: { sensor: "33MP Exmor", video: "4K 60p", af: "759 pts", iso: "100-51200" } },
    { id: 4, name: "Fujifilm X-T5", brand: "fuji", category: "cameras", price: "199,990", image: "https://images.unsplash.com/photo-1581591524425-c7e0978865fc?w=400&q=80", summary: "40MP APS-C Classic", features: { sensor: "40MP X-Trans", video: "6.2K 30p", af: "425 pts", iso: "80-51200" } },
    { id: 5, name: "Canon RF 24-70mm", brand: "canon", category: "lenses", price: "189,990", image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=400&q=80", summary: "Standard Zoom", features: { focal: "24-70mm", aperture: "f/2.8", mount: "RF", weight: "900g" } },
    { id: 6, name: "Sony 70-200mm GM", brand: "sony", category: "lenses", price: "279,990", image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=400&q=80", summary: "Telephoto Zoom", features: { focal: "70-200mm", aperture: "f/2.8", mount: "E-Mount", weight: "1045g" } },
    { id: 7, name: "Rode VideoMic", brand: "rode", category: "audio", price: "24,990", image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=400&q=80", summary: "Shotgun Mic", features: { type: "Shotgun", polar: "Super-Cardioid", power: "Battery", conn: "3.5mm" } },
    { id: 8, name: "Godox AD600", brand: "godox", category: "lighting", price: "79,990", image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&q=80", summary: "Studio Strobe", features: { power: "600Ws", recycle: "0.9s", ttl: "Yes", weight: "2.95kg" } }
];

// --- STATE ---
const state = {
    category: 'all',
    brand: 'all',
    compareList: JSON.parse(localStorage.getItem('fotolab_compare')) || [],
    sliderIndex: 0
};

// --- FUNCTIONS ---

// 1. Save Compare List to LocalStorage
function saveCompareList() {
    localStorage.setItem('fotolab_compare', JSON.stringify(state.compareList));
}

// 2. Render Products (Only if grid exists)
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    let filtered = productsData;
    if (state.category !== 'all') filtered = filtered.filter(p => p.category === state.category);
    if (state.brand !== 'all') filtered = filtered.filter(p => p.brand === state.brand);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="relative aspect-[4/3] overflow-hidden bg-surface">
                <img src="${p.image}" alt="${p.name}" class="product-image">
                <div class="absolute top-3 right-3 z-10">
                    <label class="bg-black/70 backdrop-blur px-3 py-1.5 rounded-full cursor-pointer hover:bg-accent hover:text-black transition-colors text-xs flex items-center gap-2">
                        <input type="checkbox" class="compare-check" data-id="${p.id}" ${state.compareList.includes(p.id) ? 'checked' : ''} onchange="toggleCompare(${p.id})">
                        Compare
                    </label>
                </div>
            </div>
            <div class="p-5">
                <h3 class="font-semibold text-lg mb-1 truncate">${p.name}</h3>
                <p class="text-muted text-sm mb-4 h-10 overflow-hidden text-ellipsis line-clamp-2">${p.summary}</p>
                <div class="flex items-center justify-between">
                    <span class="text-accent font-display text-xl">Rs. ${p.price}</span>
                    <button onclick="alert('Viewing details for ${p.name}')" class="text-sm font-medium hover:text-accent">Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 3. Toggle Compare
window.toggleCompare = (id) => {
    const idx = state.compareList.indexOf(id);
    if (idx > -1) state.compareList.splice(idx, 1);
    else {
        if (state.compareList.length >= 4) return alert("Max 4 items");
        state.compareList.push(id);
    }
    saveCompareList();
    renderProducts(); // Re-render to update checkbox state
    updateCompareBar();
};

function updateCompareBar() {
    const bar = document.getElementById('compareBar');
    const container = document.getElementById('selectedProducts');
    const count = document.getElementById('compareCount');
    
    if (bar) {
        if (state.compareList.length > 0) {
            bar.classList.remove('translate-y-full');
            if(count) count.innerText = state.compareList.length;
            if(container) container.innerHTML = state.compareList.map(id => {
                const p = productsData.find(x => x.id === id);
                return `<span class="bg-surface px-3 py-1 rounded text-xs border border-border">${p.name}</span>`;
            }).join('');
        } else {
            bar.classList.add('translate-y-full');
        }
    }
}

// 4. Render Comparison Table (Only on compare.html)
function renderComparison() {
    const table = document.getElementById('compareTable');
    if (!table) return;

    const items = state.compareList.map(id => productsData.find(p => p.id === id));
    if (items.length === 0) {
        table.innerHTML = '<tr><td colspan="10" class="p-8 text-center text-muted">No items selected. Go to <a href="product.html" class="text-accent underline">Products</a> to add items.</td></tr>';
        return;
    }

    const keys = ['sensor', 'focal', 'aperture', 'video', 'af', 'iso', 'weight'];
    
    let html = `
        <thead><tr class="border-b border-border">
            <th class="p-4 text-muted text-sm">Feature</th>
            ${items.map(i => `<th class="p-4 font-normal text-fg text-center">${i.name}</th>`).join('')}
        </tr></thead>
        <tbody>
            <tr class="border-b border-border/50">
                <td class="p-4 text-muted font-bold">Price</td>
                ${items.map(i => `<td class="p-4 text-accent font-bold text-center">Rs. ${i.price}</td>`).join('')}
            </tr>
            ${keys.map(k => `
                <tr class="border-b border-border/50">
                    <td class="p-4 text-muted capitalize">${k}</td>
                    ${items.map(i => `<td class="p-4 text-fg text-center">${i.features[k] || '-'}</td>`).join('')}
                </tr>
            `).join('')}
        </tbody>
    `;
    table.innerHTML = html;
}

// 5. Hero Slider (Only on index.html)
function initSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;
    setInterval(() => {
        slides[state.sliderIndex].classList.remove('active');
        state.sliderIndex = (state.sliderIndex + 1) % slides.length;
        slides[state.sliderIndex].classList.add('active');
    }, 5000);
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    
    // Product Page Logic
    if (document.getElementById('productsGrid')) {
        // Category Click
        document.getElementById('categoryNav')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-pill')) {
                document.querySelectorAll('.category-pill').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                state.category = e.target.dataset.category;
                renderProducts();
            }
        });
        // Brand Click
        document.getElementById('brandFilter')?.addEventListener('click', (e) => {
            const btn = e.target.closest('.brand-card');
            if (btn) {
                document.querySelectorAll('.brand-card').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.brand = btn.dataset.brand;
                renderProducts();
            }
        });
        renderProducts();
        updateCompareBar();
    }

    // Compare Page Logic
    if (document.getElementById('compareTable')) {
        renderComparison();
        document.getElementById('clearCompareBtn')?.addEventListener('click', () => {
            state.compareList = [];
            saveCompareList();
            renderComparison();
            alert("Comparison cleared");
        });
    }

    // Home Page Logic
    if (document.querySelector('.hero-slide')) {
        initSlider();
    }
    
    // Global Compare Bar Clear
    document.getElementById('clearCompare')?.addEventListener('click', () => {
        state.compareList = [];
        saveCompareList();
        updateCompareBar();
        // If on compare page, re-render
        if(document.getElementById('compareTable')) renderComparison();
    });
});