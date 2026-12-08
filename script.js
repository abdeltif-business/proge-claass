// ================= 1. Données des produits =================
const products = [
    {
        id: 1,
        name: "Chemise noire Signature",
        price: 490,
        gender: "man",
        age: "s",
        category: "top",
        color: "#7889A1",
        accentColor: "#DCE2EA",
        pattern: "dino",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&crop=center&w=800&h=900&q=90"
    },
    {
        id: 2,
        name: "Pantalon noir Premium",
        price: 180,
        gender: "man",
        age: "s",
        category: "pants",
        color: "#59697F",
        accentColor: "#BAC4D1",
        pattern: "denim",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&crop=center&w=800&h=900&q=90"
    },
    {
        id: 3,
        name: "Costume Noir Signature",
        price: 2490,
        gender: "man",
        age: "l",
        category: "suit",
        color: "#9BA8BA",
        accentColor: "#EEF1F4",
        pattern: "dots",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&h=1100&q=90"
    },
    {
        id: 4,
        name: "Chemise Club ivoire",
        price: 450,
        gender: "man",
        age: "m",
        category: "top",
        color: "#7889A1",
        accentColor: "#FFFFFF",
        pattern: "stripes",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&crop=center&w=800&h=900&q=90"
    },
    {
        id: 5,
        name: "Costume Ivoire Club",
        price: 2190,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#697990",
        accentColor: "#EEF1F4",
        pattern: "flower",
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&h=1100&q=90"
    },
    {
        id: 27,
        name: "Blazer rose & pantalon marine",
        price: 1790,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#B56D7C",
        accentColor: "#253552",
        pattern: "solid",
        image: "assets/costumes/costume-01.jpg"
    },
    {
        id: 28,
        name: "Costume trois pièces violet Prestige",
        price: 3290,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#392443",
        accentColor: "#C9A96E",
        pattern: "three-piece",
        image: "assets/costumes/costume-02.jpg"
    },
    {
        id: 29,
        name: "Costume croisé bleu marine",
        price: 2890,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#17243D",
        accentColor: "#C9A96E",
        pattern: "double-breasted",
        image: "assets/costumes/costume-03.jpg"
    },
    {
        id: 30,
        name: "Blazer marine et pantalon ivoire",
        price: 2290,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#1C2A42",
        accentColor: "#EEE8DD",
        pattern: "summer",
        image: "assets/costumes/costume-04.jpg"
    },
    {
        id: 31,
        name: "Costume beige Édition Signature",
        price: 1990,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#C2B49F",
        accentColor: "#D8793E",
        pattern: "paisley",
        image: "assets/costumes/costume-05.jpg"
    },
    {
        id: 32,
        name: "Costume Prince-de-Galles trois pièces",
        price: 3490,
        gender: "man",
        age: "m",
        category: "suit",
        color: "#A99A7A",
        accentColor: "#554532",
        pattern: "houndstooth",
        image: "assets/costumes/costume-06.jpg"
    },
    {
        id: 6,
        name: "Pantalon Couture noir",
        price: 130,
        gender: "man",
        age: "l",
        category: "pants",
        color: "#4F5E72",
        accentColor: "#C8D0DA",
        pattern: "sport",
        image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&crop=center&w=800&h=900&q=90"
    },
    {
        id: 7,
        name: "Chemise nuit élégante",
        price: 520,
        gender: "man",
        age: "l",
        category: "top",
        color: "#8797AC",
        accentColor: "#EDF0F4",
        pattern: "heart",
        image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&crop=center&w=800&h=900&q=90"
    },
    {
        id: 45,
        name: "Chemise blanche décontractée",
        price: 420,
        gender: "man",
        age: "m",
        category: "top",
        color: "#F4F2ED",
        accentColor: "#26364D",
        pattern: "solid",
        image: "assets/chemises/chemise-01.jpg"
    },
    {
        id: 46,
        name: "Chemise blanche Casual Slim",
        price: 450,
        gender: "man",
        age: "m",
        category: "top",
        color: "#F7F7F4",
        accentColor: "#C2B49F",
        pattern: "solid",
        image: "assets/chemises/chemise-02.jpg"
    },
    {
        id: 47,
        name: "Chemise blanche ajustée Signature",
        price: 490,
        gender: "man",
        age: "m",
        category: "top",
        color: "#FFFFFF",
        accentColor: "#252525",
        pattern: "solid",
        image: "assets/chemises/chemise-03.jpg"
    },
    {
        id: 48,
        name: "Chemise blanche City Chic",
        price: 520,
        gender: "man",
        age: "m",
        category: "top",
        color: "#F6F4EF",
        accentColor: "#9E7C57",
        pattern: "solid",
        image: "assets/chemises/chemise-04.jpg"
    },
    {
        id: 49,
        name: "Chemise noire Urban Fit",
        price: 450,
        gender: "man",
        age: "m",
        category: "top",
        color: "#151515",
        accentColor: "#F4F2ED",
        pattern: "solid",
        image: "assets/chemises/chemise-05.jpg"
    },
    {
        id: 50,
        name: "Chemise noire avec boutons de manchette",
        price: 590,
        gender: "man",
        age: "m",
        category: "top",
        color: "#111111",
        accentColor: "#C9A96E",
        pattern: "formal",
        image: "assets/chemises/chemise-06.jpg"
    },
    {
        id: 51,
        name: "Duo chemises blanche et noire",
        price: 790,
        gender: "man",
        age: "m",
        category: "top",
        color: "#F7F7F4",
        accentColor: "#171717",
        pattern: "two-pack",
        image: "assets/chemises/chemise-07.jpg"
    },
    {
        id: 52,
        name: "Chemise noire coupe droite",
        price: 520,
        gender: "man",
        age: "m",
        category: "top",
        color: "#161616",
        accentColor: "#C9A96E",
        pattern: "solid",
        image: "assets/chemises/chemise-08.jpg"
    },
    {
        id: 53,
        name: "Chemise blanche rayée Graphique",
        price: 490,
        gender: "man",
        age: "m",
        category: "top",
        color: "#F6F5F1",
        accentColor: "#53545A",
        pattern: "stripes",
        image: "assets/chemises/chemise-09.jpg"
    },
    {
        id: 54,
        name: "Chemise grise rayée Business",
        price: 550,
        gender: "man",
        age: "m",
        category: "top",
        color: "#77797E",
        accentColor: "#F2F1EE",
        pattern: "stripes",
        image: "assets/chemises/chemise-10.jpg"
    },
    {
        id: 55,
        name: "Chemise blanche fines rayures",
        price: 460,
        gender: "man",
        age: "m",
        category: "top",
        color: "#F7F6F2",
        accentColor: "#74757A",
        pattern: "stripes",
        image: "assets/chemises/chemise-11.jpg"
    },
    {
        id: 56,
        name: "Chemise gris clair rayée Signature",
        price: 520,
        gender: "man",
        age: "m",
        category: "top",
        color: "#A6A7A8",
        accentColor: "#F7F6F2",
        pattern: "stripes",
        image: "assets/chemises/chemise-12.jpg"
    },
    {
        id: 8,
        name: "Pantalon Coton VIP",
        price: 110,
        gender: "man",
        age: "m",
        category: "pants",
        color: "#A9B4C3",
        accentColor: "#F4F6F8",
        pattern: "solid",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&crop=center&w=800&h=900&q=90"
    },
    {
        id: 13,
        name: "Richelieu noir en cuir",
        price: 690,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#202020",
        accentColor: "#C9A96E",
        pattern: "classic",
        image: "assets/chaussures/chaussure-01.jpg"
    },
    {
        id: 14,
        name: "Double boucle cognac",
        price: 750,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#804B2E",
        accentColor: "#D2A576",
        pattern: "double-buckle",
        image: "assets/chaussures/chaussure-02.jpg"
    },
    {
        id: 15,
        name: "Monk strap cuir marron",
        price: 850,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#86502F",
        accentColor: "#D8B08A",
        pattern: "monk",
        image: "assets/chaussures/chaussure-03.png"
    },
    {
        id: 16,
        name: "Mocassin noir brillant",
        price: 790,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#202020",
        accentColor: "#B99A66",
        pattern: "loafer",
        image: "assets/chaussures/chaussure-04.png"
    },
    {
        id: 17,
        name: "Mocassins bicolores Premium",
        price: 820,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#6E3826",
        accentColor: "#D3A775",
        pattern: "loafer",
        image: "assets/chaussures/chaussure-05.png"
    },
    {
        id: 18,
        name: "Oxford marron en cuir",
        price: 900,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#73442F",
        accentColor: "#D2A576",
        pattern: "oxford",
        image: "assets/chaussures/chaussure-06.png"
    },
    {
        id: 19,
        name: "Oxford noir Signature",
        price: 950,
        gender: "man",
        age: "m",
        category: "shoes",
        color: "#202020",
        accentColor: "#B99A66",
        pattern: "oxford",
        image: "assets/chaussures/chaussure-07.png"
    },
    {
        id: 20,
        name: "Cravate rouge à carreaux",
        price: 390,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#8E1B2B",
        accentColor: "#E3C8B2",
        pattern: "checks",
        image: "assets/cravates/cravate-01.png"
    },
    {
        id: 21,
        name: "Cravate verte motif original",
        price: 350,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#16854A",
        accentColor: "#BCEACB",
        pattern: "ornamental",
        image: "assets/cravates/cravate-02.png"
    },
    {
        id: 22,
        name: "Cravate bleu marine à motifs",
        price: 490,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#20345D",
        accentColor: "#D5C28E",
        pattern: "dots",
        image: "assets/cravates/cravate-03.jpg"
    },
    {
        id: 23,
        name: "Cravate rayée marine et dorée",
        price: 420,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#253552",
        accentColor: "#C9A96E",
        pattern: "stripes",
        image: "assets/cravates/cravate-04.png"
    },
    {
        id: 24,
        name: "Cravate jaune à rayures",
        price: 380,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#D6B735",
        accentColor: "#50617C",
        pattern: "stripes",
        image: "assets/cravates/cravate-05.png"
    },
    {
        id: 25,
        name: "Coffret de six cravates",
        price: 950,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#243653",
        accentColor: "#D8C49F",
        pattern: "assorted",
        image: "assets/cravates/cravate-06.jpg"
    },
    {
        id: 26,
        name: "Sélection de cravates colorées",
        price: 890,
        gender: "man",
        age: "m",
        category: "ties",
        color: "#592A57",
        accentColor: "#D8C49F",
        pattern: "assorted",
        image: "assets/cravates/cravate-07.jpg"
    }
];

// ================= 2. État de l'application =================
let currentFilters = { category: 'all' };
let cart = [];
const productsGrid = document.getElementById('productsGrid');
const outfitInfo = document.getElementById('outfitInfo');

// ================= 3. Affichage et filtres =================
function renderProducts() {
    const filtered = products.filter(item => {
        return currentFilters.category === 'all' || item.category === currentFilters.category;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 40px; font-weight:700;">Aucun vêtement ne correspond à ces filtres 🎈</p>`;
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <article class="product-card ${product.category === 'suit' ? 'suit-card' : product.category === 'shoes' ? 'shoe-card' : product.category === 'ties' ? 'tie-card' : ''}" 
                 onmouseenter="tryOnProduct(${product.id})" 
                 onclick="tryOnProduct(${product.id})">
            <div class="product-img-wrap">
                <img src="${product.image}" alt="${product.name}" loading="eager" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22900%22 viewBox=%220 0 800 900%22%3E%3Crect width=%22800%22 height=%22900%22 fill=%22%2311100f%22/%3E%3Ctext x=%22400%22 y=%22440%22 fill=%22%23b99a66%22 font-family=%22Georgia%22 font-size=%2272%22 text-anchor=%22middle%22%3ENOIR HOMME%3C/text%3E%3Ctext x=%22400%22 y=%22510%22 fill=%22%23ffffff%22 font-family=%22Arial%22 font-size=%2224%22 text-anchor=%22middle%22%3E${encodeURIComponent(product.name)}%3C/text%3E%3C/svg%3E';">
                <span class="try-badge">🪄 Essayer</span>
                <span class="age-tag">${product.category === 'top' ? 'Chemise' : product.category === 'pants' ? 'Pantalon' : product.category === 'shoes' ? 'Chaussures' : product.category === 'ties' ? 'Cravate' : 'Costume'}</span>
            </div>
            <div class="product-info">
                <div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">${product.price} MAD</div>
                </div>
                <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                    + Ajouter au panier
                </button>
            </div>
        </article>
    `).join('');
}

// Activation des boutons de filtre
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        const value = btn.dataset.value;
        setFilter(type, value);
    });
});

function setFilter(type, value) {
    currentFilters[type] = value;

    // Mise à jour des boutons actifs
    document.querySelectorAll(`.filter-btn[data-type="${type}"]`).forEach(b => {
        b.classList.toggle('active', b.dataset.value === value);
    });

    renderProducts();
}

// ================= 4. Essayage virtuel =================
function tryOnProduct(productId) {
    const item = products.find(p => p.id === productId);
    if (!item) return;

    const stage = document.getElementById('mannequinStage');
    const mannequinImage = document.getElementById('mannequinImage');
    stage.classList.add('is-changing');
    mannequinImage.src = item.image;
    mannequinImage.alt = `Homme portant ${item.name}`;
    setTimeout(() => stage.classList.remove('is-changing'), 220);
    outfitInfo.innerHTML = `<div>Tenue sélectionnée :</div><div><span class="outfit-badge">${item.name}</span></div>`;
}

// Bouton pour retirer la tenue
document.getElementById('resetMannequinBtn').addEventListener('click', () => {
    const mannequinImage = document.getElementById('mannequinImage');
    mannequinImage.src = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&crop=top&w=700&h=900&q=90';
    mannequinImage.alt = 'Homme portant un costume noir';
    outfitInfo.innerHTML = '<p>Survolez un vêtement pour l’essayer 👔</p>';
});

// ================= 5. Gestion du panier =================
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const orderForm = document.getElementById('orderForm');

function toggleCart(open) {
    cartDrawer.classList.toggle('open', open);
    cartOverlay.classList.toggle('open', open);
}

document.getElementById('openCartBtn').addEventListener('click', () => toggleCart(true));
document.getElementById('closeCartBtn').addEventListener('click', () => toggleCart(false));
cartOverlay.addEventListener('click', () => toggleCart(false));

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    // Essayage automatique lors de l'ajout
    tryOnProduct(productId);
    updateCartUI();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    // Mise à jour du compteur
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalCount;
    orderForm.hidden = cart.length === 0;

    // Mise à jour du total
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotalEl.textContent = `${totalPrice} MAD`;

    // Affichage des articles
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color:#888; margin-top:40px;">Votre panier est vide 🛒</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price * item.qty} MAD</div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Supprimer">🗑️</button>
        </div>
    `).join('');
}

// Envoi de la commande sur WhatsApp
orderForm.addEventListener('submit', event => {
    event.preventDefault();

    if (cart.length === 0) {
        orderForm.hidden = true;
        return;
    }

    const formData = new FormData(orderForm);
    const orderLines = cart.map(item => `- ${item.name} x${item.qty} — ${item.price * item.qty} MAD`);
    const message = [
        'Bonjour NOIR HOMME, je souhaite passer commande.',
        `Nom : ${formData.get('name')}`,
        `Téléphone : ${formData.get('phone')}`,
        `Adresse : ${formData.get('address')}`,
        '',
        'Ma commande :',
        ...orderLines,
        `Total : ${cart.reduce((sum, item) => sum + item.price * item.qty, 0)} MAD`
    ].join('\n');
    const whatsappUrl = `https://wa.me/212629103957?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
        whatsappWindow.opener = null;
    } else {
        window.location.assign(whatsappUrl);
    }
});

// Initialisation du magasin
const collectionVideo = document.querySelector('.collection-film-frame video');
const videoHelp = document.getElementById('videoHelp');

if (window.location.protocol === 'file:') {
    videoHelp.hidden = false;
} else {
    collectionVideo.addEventListener('error', () => {
        videoHelp.hidden = false;
    });
}

renderProducts();
updateCartUI();