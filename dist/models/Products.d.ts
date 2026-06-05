export interface Rating {
    rate: number;
    count: number;
}
export interface Product {
    readonly id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: Rating;
}
export interface LocalProduct extends Product {
    addedAt: string;
}
export type ProductIdentifier = number | string;
export type ProductSummary = Pick<Product, 'id' | 'title' | 'price'>;
//# sourceMappingURL=Products.d.ts.map