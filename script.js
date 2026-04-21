// ==========================================
// DADOS DE PRODUTOS
// ==========================================

const products = [
    {
        id: 1,
        name: 'Cerveja Puro Malte',
        description: 'Cerveja artesanal 100% malte com corpo robusto e sabor encorpado. Aroma complexo e final seco.',
        price: 12.90,
        category: 'Premium',
        image: '🍺'
    },
    {
        id: 2,
        name: 'Cerveja Artesanal IPA',
        description: 'India Pale Ale com lúpulos selecionados. Amargor equilibrado e aroma cítrico intenso. Perfeita para os amantes de hoppy beers.',
        price: 14.50,
        category: 'Especial',
        image: '🍻'
    },
    {
        id: 3,
        name: 'Cerveja Zero Álcool',
        description: 'Cerveja artesanal sem álcool com sabor completo. Perfeita para quem quer aproveitar sem excesso. Refrescante e leve.',
        price: 10.90,
        category: 'Sem Álcool',
        image: '🥤'
    },
    {
        id: 4,
        name: 'Cerveja Stout Premium',
        description: 'Cerveja escura encorpada com notas de chocolate e café. Cremosa na boca com final prolongado. Um clássico revisitado.',
        price: 15.90,
        category: 'Premium',
        image: '🍺'
    },
    {
        id: 5,
        name: 'Cerveja Trigo Belga',
        description: 'Estilo Witbier com trigo e especiarias. Refrescante, com notas de banana e cravo. Ideal para dias quentes.',
        price: 13.50,
        category: 'Especial',
        image: '🍻'
    },
    {
        id: 6,
        name: 'Cerveja Pilsen Artesanal',
        description: 'Clássica Pilsen com toque artesanal. Crisp, refrescante e com final limpo. A escolha perfeita para qualquer momento.',
        price: 11.50,
        category: 'Clássica',
        image: '🥤'
    }
];

// ==========================================
// VARIÁVEIS GLOBAIS
// ==========================================

let cart = [];
let filteredProducts = [...products];

// ==========================================
// DOM ELEMENTS
// ==========================================

const cartToggle = document.getElementById('cartToggle');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const whatsappBtn = document.getElementById('whatsappBtn');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');

// ==========================================
// EVENTOS
// ==========================================

cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);
searchInput.addEventListener('input', handleSearch);
whatsappBtn.addEventListener('click', openWhatsapp);

// ==========================================
// FUNÇÕES DE CARRINHO
// ==========================================

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // Atualizar contagem do carrinho
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Renderizar itens do carrinho
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Carrinho vazio</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    // Calcular e exibir total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `R$ ${total.toFixed(2)}`;

    // Salvar no localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ==========================================
// FUNÇÕES DE PRODUTOS
// ==========================================

function renderProducts(productsToRender = products) {
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Comprar
                    </button>
                    <button class="btn-favorite" title="Favoritar">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Adicionar event listeners aos botões de favorito
    document.querySelectorAll('.btn-favorite').forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            const productName = products[index].name;
            if (btn.classList.contains('active')) {
                showNotification(`${productName} adicionado aos favoritos!`);
            }
        });
    });
}

// ==========================================
// FUNÇÕES DE BUSCA E FILTRO
// ==========================================

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();

    if (searchTerm === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filteredProducts);

    // Feedback visual
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <p style="color: #999; font-size: 1.1rem;">Nenhum produto encontrado para "${searchTerm}"</p>
            </div>
        `;
    }
}

// ==========================================
// FUNÇÕES DE INTEGRAÇÃO EXTERNA
// ==========================================

function openWhatsapp() {
    const phone = '5592993428629';
    const message = 'Olá Colarinho! Gostaria de fazer um pedido.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// ==========================================
// NOTIFICAÇÕES
// ==========================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: linear-gradient(135deg, #f4c430, #d4a830);
        color: #1a1a1a;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        font-weight: 600;
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==========================================
// SCROLL EFFECTS
// ==========================================

function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Carregar carrinho do localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }

    // Renderizar produtos
    renderProducts();

    // Adicionar animações de scroll
    addScrollAnimations();

    // Fechar modal ao clicar no overlay
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('active');
        }
    });

    // Evento do botão "Comprar Agora" no hero
    document.querySelector('.hero-btn').addEventListener('click', () => {
        document.getElementById('productsGrid').scrollIntoView({ behavior: 'smooth' });
    });
});

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function formatPrice(price) {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
}

// Animar entrada dos elementos na página
window.addEventListener('load', () => {
    document.querySelectorAll('.highlight-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.animation = `slideInUp 0.6s ease-out ${index * 0.1}s forwards`;
    });
});
