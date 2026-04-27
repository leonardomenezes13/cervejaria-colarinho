import { clearCart, closeCart, getCartItems, getCartTotal, isCartEmpty } from '../cart/cart.js';
import { getCustomerData, hasCustomerData, saveCustomerData } from '../customer/customer.js';
import { elements } from '../../dom/elements.js';
import { showNotification } from '../../ui/notifications.js';
import { formatPrice } from '../../utils/formatPrice.js';

let pendingCheckout = false;

export function initCheckout() {
    elements.whatsappBtn.addEventListener('click', openWhatsapp);
    elements.loginToggle.addEventListener('click', () => {
        pendingCheckout = false;
        openAuthModal();
    });
    elements.closeAuthModalButton.addEventListener('click', closeAuthModal);
    elements.authModal.addEventListener('click', handleAuthOverlayClick);
    elements.authForm.addEventListener('submit', handleAuthSubmit);
    elements.checkoutButton.addEventListener('click', handleCheckout);
    elements.closeSummaryModalButton.addEventListener('click', closeSummaryModal);
    elements.summaryModal.addEventListener('click', handleSummaryOverlayClick);
    elements.editOrderButton.addEventListener('click', handleEditOrder);
    elements.confirmOrderButton.addEventListener('click', confirmOrder);
}

function openAuthModal() {
    elements.authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
    elements.authModal.classList.remove('active');

    if (!elements.cartSidebar.classList.contains('active') && !elements.summaryModal.classList.contains('active')) {
        document.body.style.overflow = 'auto';
    }
}

function handleAuthOverlayClick(event) {
    if (event.target === elements.authModal) {
        closeAuthModal();
    }
}

function openSummaryModal() {
    renderOrderSummary();
    elements.summaryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSummaryModal() {
    elements.summaryModal.classList.remove('active');

    if (!elements.cartSidebar.classList.contains('active') && !elements.authModal.classList.contains('active')) {
        document.body.style.overflow = 'auto';
    }
}

function handleSummaryOverlayClick(event) {
    if (event.target === elements.summaryModal) {
        closeSummaryModal();
    }
}

function handleCheckout() {
    if (isCartEmpty()) {
        showNotification('Seu carrinho esta vazio.');
        return;
    }

    pendingCheckout = true;

    if (hasCustomerData()) {
        openSummaryModal();
        return;
    }

    openAuthModal();
}

function handleAuthSubmit(event) {
    event.preventDefault();

    if (!elements.authForm.reportValidity()) {
        return;
    }

    saveCustomerData();
    showNotification('Dados salvos com sucesso.');
    closeAuthModal();

    if (pendingCheckout) {
        openSummaryModal();
    }
}

function handleEditOrder() {
    closeSummaryModal();
    openAuthModal();
}

function confirmOrder() {
    if (isCartEmpty()) {
        closeSummaryModal();
        showNotification('Seu carrinho esta vazio.');
        return;
    }

    const orderMessage = buildWhatsappOrderMessage();
    pendingCheckout = false;
    window.open(`https://wa.me/5592994662077?text=${encodeURIComponent(orderMessage)}`, '_blank');

    clearCart();
    closeSummaryModal();
    closeCart();
    showNotification('Pedido confirmado. Voce sera redirecionado para o WhatsApp.');
}

function openWhatsapp() {
    const phone = '5592994662077';
    const message = 'Ola Colarinho! Gostaria de fazer um pedido.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

function renderOrderSummary() {
    const customer = getCustomerData();
    const cartItems = getCartItems();
    const fullAddress = [
        `${customer.street}, ${customer.number}`,
        customer.district,
        `${customer.city} - ${customer.state}`,
        `CEP ${customer.cep}`
    ];

    if (customer.complement) {
        fullAddress.splice(1, 0, customer.complement);
    }

    elements.summaryCustomer.innerHTML = `
        <p><strong>${customer.name}</strong></p>
        <p>${customer.email}</p>
        <p>${customer.whatsapp}</p>
        <p>CPF: ${customer.cpf}</p>
    `;

    elements.summaryAddress.innerHTML = fullAddress
        .filter(Boolean)
        .map((line) => `<p>${line}</p>`)
        .join('');

    elements.summaryItems.innerHTML = cartItems.map((item) => `
        <div class="summary-line">
            <span>${item.quantity}x ${item.name}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    elements.summaryTotal.textContent = formatPrice(getCartTotal());
}

function buildWhatsappOrderMessage() {
    const customer = getCustomerData();
    const cartItems = getCartItems();
    const items = cartItems.map((item) =>
        `- ${item.quantity}x ${item.name} (${formatPrice(item.price * item.quantity)})`
    ).join('\n');
    const addressLines = [
        `${customer.street}, ${customer.number}`,
        customer.complement ? `Complemento: ${customer.complement}` : '',
        `${customer.district} - ${customer.city}/${customer.state}`,
        `CEP: ${customer.cep}`
    ].filter(Boolean).join('\n');

    return [
        'Ola Colarinho! Gostaria de confirmar meu pedido.',
        '',
        'Cliente:',
        `${customer.name}`,
        `Email: ${customer.email}`,
        `WhatsApp: ${customer.whatsapp}`,
        `CPF: ${customer.cpf}`,
        '',
        'Entrega:',
        addressLines,
        '',
        'Itens:',
        items,
        '',
        `Total: ${formatPrice(getCartTotal())}`
    ].join('\n');
}
