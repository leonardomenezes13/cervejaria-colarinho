import { products } from '../../data/products.js';
import { elements } from '../../dom/elements.js';
import { addScrollAnimations } from '../../ui/scrollAnimations.js';
import { formatPrice } from '../../utils/formatPrice.js';
import { addToCart } from '../cart/cart.js';

let filteredProducts = [...products];

export function initProductList() {
    elements.searchInput.addEventListener('input', handleSearch);
    elements.productsGrid.addEventListener('click', handleProductsGridClick);
    renderProducts();
}

function renderProducts(productsToRender = products) {
    elements.productsGrid.innerHTML = productsToRender.map((product) => `
        <div class="product-card">
            ${renderProductImage(product)}
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" type="button" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Adicionar ao carrinho
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    addScrollAnimations();
}

function renderProductImage(product) {
    if (product.image) {
        return `
            <div class="product-image has-photo">
                <img class="product-photo" src="${product.image}" alt="${product.name}">
            </div>
        `;
    }

    return `
        <div class="product-image">
            <div class="bottle-illustration" aria-hidden="true">
                <div class="bottle-cap"></div>
                <div class="bottle-neck"></div>
                <div class="bottle-body">
                    <div class="bottle-label">PILSEN</div>
                </div>
            </div>
        </div>
    `;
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
        elements.productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <p style="color: #999; font-size: 1.1rem;">Nenhum produto encontrado para "${searchTerm}"</p>
            </div>
        `;
        return;
    }

    renderProducts(filteredProducts);
}

function handleProductsGridClick(event) {
    const button = event.target.closest('.btn-add-cart');

    if (!button) {
        return;
    }

    addToCart(Number(button.dataset.productId));
}
