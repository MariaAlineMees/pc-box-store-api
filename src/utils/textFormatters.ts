import { Product } from "../models/Products";

export function formatCurrency(value: number): string{
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value)
}

export function createSeparator(size: number = 40): string {
    return '-'.repeat(size)
}

export function formatProduct(product: Product): string{
    return `
 ${createSeparator()} 
 ID: ${product.id}
 Produto: ${product.title}
 Preco: ${formatCurrency(product.price)}
 Categoria: ${product.category}
 Avaliacao: ${product.rating.rate}
 ${createSeparator()} 
    `
}