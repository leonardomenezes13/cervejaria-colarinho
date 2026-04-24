//Transforma um numero em texto de preco no formato brasileirto.

export function formatPrice(price) {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
}