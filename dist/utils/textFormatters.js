"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatCurrency = formatCurrency;
exports.createSeparator = createSeparator;
exports.formatProduct = formatProduct;
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}
function createSeparator(size = 40) {
    return '-'.repeat(size);
}
function formatProduct(product) {
    return `
 ${createSeparator()} 
 ID: ${product.id}
 Produto: ${product.title}
 Preco: ${formatCurrency(product.price)}
 Categoria: ${product.category}
 Avaliacao: ${product.rating.rate}
 ${createSeparator()} 
    `;
}
//# sourceMappingURL=textFormatters.js.map