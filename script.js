const products = [
    {
        id: 1,
        name: 'Cerveja Pilsen',
        description: 'leve, refrescante e equilibrada',
        price: 11.0
    }
];

let cart = [];
let filteredProducts = [...products];

const cartToggle = document.getElementById('cartToggle');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartButton = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const whatsappBtn = document.getElementById('whatsappBtn');
const loginToggle = document.getElementById('loginToggle');
const authModal = document.getElementById('authModal');
const closeAuthModalButton = document.getElementById('closeAuthModal');
const authForm = document.getElementById('authForm');
const checkoutButton = document.getElementById('checkoutButton');
const searchCepBtn = document.getElementById('searchCepBtn');
const heroButton = document.querySelector('.hero-btn');
const customerWhatsappInput = document.getElementById('customerWhatsapp');
const cpfInput = document.getElementById('cpf');
const cepInput = document.getElementById('cep');
const streetInput = document.getElementById('street');
const districtInput = document.getElementById('district');
const cityInput = document.getElementById('city');
const stateInput = document.getElementById('state');

cartToggle.addEventListener('click', openCart);
closeCartButton.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
searchInput.addEventListener('input', handleSearch);
whatsappBtn.addEventListener('click', openWhatsapp);
loginToggle.addEventListener('click', openAuthModal);
closeAuthModalButton.addEventListener('click', closeAuthModal);
authModal.addEventListener('click', handleAuthOverlayClick);
authForm.addEventListener('submit', handleAuthSubmit);
checkoutButton.addEventListener('click', openAuthModal);
searchCepBtn.addEventListener('click', searchCep);
heroButton.addEventListener('click', () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});
customerWhatsappInput.addEventListener('input', () => {
    customerWhatsappInput.value = formatWhatsapp(customerWhatsappInput.value);
});
cpfInput.addEventListener('input', () => {
    cpfInput.value = formatCpf(cpfInput.value);
});
cepInput.addEventListener('input', () => {
    cepInput.value = formatCep(cepInput.value);
});
stateInput.addEventListener('input', () => {
    stateInput.value = stateInput.value.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase();
});

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');

    if (!authModal.classList.contains('active')) {
        document.body.style.overflow = 'auto';
    }
}

function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    const existingItem = cart.find((item) => item.id === productId);

    if (!product) {
        return;
    }

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${product.name} adicionada ao carrinho.`);
}

function updateQuantity(productId, change) {
    const item = cart.find((product) => product.id === productId);

    if (!item) {
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter((product) => product.id !== productId);
    }

    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Carrinho vazio</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map((item) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-qty">
                        <button type="button" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    localStorage.setItem('colarinho-cart', JSON.stringify(cart));
}

function renderProducts(productsToRender = products) {
    productsGrid.innerHTML = productsToRender.map((product) => `
        <div class="product-card">
            <div class="product-image">
                <div class="bottle-illustration" aria-hidden="true">
                    <div class="bottle-cap"></div>
                    <div class="bottle-neck"></div>
                    <div class="bottle-body">
                        <div class="bottle-label">PILSEN</div>
                    </div>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" type="button" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Adicionar ao carrinho
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    addScrollAnimations();
}

function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();

    if (searchTerm === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter((product) =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <p style="color: #999; font-size: 1.1rem;">Nenhum produto encontrado para "${searchTerm}"</p>
            </div>
        `;
        return;
    }

    renderProducts(filteredProducts);
}

function openAuthModal() {
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
    authModal.classList.remove('active');

    if (!cartSidebar.classList.contains('active')) {
        document.body.style.overflow = 'auto';
    }
}

function handleAuthOverlayClick(event) {
    if (event.target === authModal) {
        closeAuthModal();
    }
}

async function searchCep() {
    const cep = cepInput.value.replace(/\D/g, '');

    if (cep.length !== 8) {
        showNotification('Informe um CEP válido com 8 números.');
        return;
    }

    searchCepBtn.disabled = true;
    searchCepBtn.textContent = 'Buscando...';

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            showNotification('CEP não encontrado.');
            return;
        }

        streetInput.value = data.logradouro || '';
        districtInput.value = data.bairro || '';
        cityInput.value = data.localidade || '';
        stateInput.value = data.uf || '';
        showNotification('Endereço encontrado com sucesso.');
    } catch (error) {
        showNotification('Não foi possível buscar o CEP agora.');
    } finally {
        searchCepBtn.disabled = false;
        searchCepBtn.textContent = 'Buscar CEP';
    }
}

function handleAuthSubmit(event) {
    event.preventDefault();

    if (!authForm.reportValidity()) {
        return;
    }

    showNotification('Cadastro preenchido com sucesso.');
    closeAuthModal();
}

function openWhatsapp() {
    const phone = '5592994662077';
    const message = 'Olá Colarinho! Gostaria de fazer um pedido.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    requestAnimationFrame(() => {
        notification.classList.add('visible');
    });

    setTimeout(() => {
        notification.classList.remove('visible');
        setTimeout(() => notification.remove(), 300);
    }, 2800);
}

function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach((card) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

function formatPrice(price) {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
}

function formatWhatsapp(value) {
    const digits = value.replace(/\D/g, '').slice(0, 11);

    if (digits.length <= 2) {
        return digits;
    }

    if (digits.length <= 7) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

function formatCpf(value) {
    const digits = value.replace(/\D/g, '').slice(0, 11);

    return digits
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function formatCep(value) {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    return digits.replace(/(\d{5})(\d{1,3})$/, '$1-$2');
}

function loadCart() {
    const savedCart = localStorage.getItem('colarinho-cart');

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    loadCart();
});
