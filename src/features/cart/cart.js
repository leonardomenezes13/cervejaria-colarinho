import { products } from '../../data/products.js';
import { elements } from '../../dom/elements.js';
import { showNotification } from '../../ui/notifications.js';
import { formatPrice } from '../../utils/formatPrice.js';

const STORAGE_KEY = 'colarinho-cart';

let cart = [];

export function initCart() {
    elements.cartToggle.addEventListener('click', openCart);
    elements.closeCartButton.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    elements.cartItemsContainer.addEventListener('click', handleCartItemsClick);

    loadCart();
}

export function openCart() {
    elements.cartSidebar.classList.add('active');
    elements.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

export function closeCart() {
    elements.cartSidebar.classList.remove('active');
    elements.cartOverlay.classList.remove('active');

    if (!elements.authModal.classList.contains('active') && !elements.summaryModal.classList.contains('active')) {
        document.body.style.overflow = 'auto';
    }
}

export function addToCart(productId) {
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

export function updateQuantity(productId, change) {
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

export function isCartEmpty() {
    return cart.length === 0;
}

export function getCartItems() {
    return [...cart];
}

export function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

export function clearCart() {
    cart = [];
    updateCart();
}

function handleCartItemsClick(event) {
    const button = event.target.closest('[data-cart-action]');

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.productId);
    const change = button.dataset.cartAction === 'increase' ? 1 : -1;

    updateQuantity(productId, change);
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    elements.cartCount.textContent = totalItems;
    elements.cartTotal.textContent = formatPrice(getCartTotal());

    if (cart.length === 0) {
        elements.cartItemsContainer.innerHTML = '<p class="empty-cart">Carrinho vazio</p>';
    } else {
        elements.cartItemsContainer.innerHTML = cart.map((item) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-qty">
                        <button type="button" data-cart-action="decrease" data-product-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-cart-action="increase" data-product-id="${item.id}">+</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem(STORAGE_KEY);

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    updateCart();
}
