export function formatPrice(price) {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
}
