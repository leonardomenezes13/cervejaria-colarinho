import {getCustomerData} from "script.js"

function buildWhatsappOrderMessage() {
    const customer = getCustomerData();
    const items = cart.map((item) =>
        `- ${item.quantity}x ${item.name} (${formatPrice(item.price * item.quantity)})`
    ).join('\n');
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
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
        `Total: ${formatPrice(totalPrice)}`
    ].join('\n');
}
