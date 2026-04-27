import { elements } from '../dom/elements.js';

export function initHeroNavigation() {
    elements.heroButton.addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
}
