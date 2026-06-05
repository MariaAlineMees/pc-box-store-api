import { Product, ProductIdentifier } from "../models/Products";
export declare class StoreApiService {
    private readonly baseUrl;
    constructor(baseUrl?: string);
    getAllProducts(): Promise<Product[]>;
    getProductById(id: ProductIdentifier): Promise<Product>;
}
//# sourceMappingURL=StoreApiService.d.ts.map