import { initCart } from './features/cart/cart.js';
import { initCepSearch } from './features/cep/cep.js';
import { initCheckout } from './features/checkout/checkout.js';
import { initCustomer } from './features/customer/customer.js';
import { initProductList } from './features/products/productList.js';
import { initHeroNavigation } from './ui/hero.js';
import { animateHighlightCards } from './ui/scrollAnimations.js';

document.addEventListener('DOMContentLoaded', () => {
    initCart();
    initCustomer();
    initCheckout();
    initCepSearch();
    initProductList();
    initHeroNavigation();
});

window.addEventListener('load', animateHighlightCards);
