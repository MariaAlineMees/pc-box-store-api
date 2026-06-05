import { APIError } from "../models/CustomError";
import { Product, ProductIdentifier } from "../models/Products";

export class StoreApiService {
    private readonly baseUrl: string;

    constructor(baseUrl: string = 'https://fakestoreapi.com') {
        this.baseUrl = baseUrl
    }

    public async getAllProducts(): Promise<Product[]> {
        try {
            const response: Response = await fetch(`${this.baseUrl}/products`)

            if (!response.ok) {
                throw new APIError('Erro ao buscar produtos')
            }

            const products: Product[] = await response.json()

            return products

        } catch (error) {
            if (error instanceof APIError) {
                throw error
            }
            throw new APIError('Falha de comunicacao com API')
        }
    }

    public async getProductById(id: ProductIdentifier): Promise<Product> {
        try {
            const response: Response = await fetch(`${this.baseUrl}/products/${id}`)

            if (!response.ok) {
                throw new APIError('Produto nao encontrado')
            }

            const product: Product = await response.json()

            return product

        } catch (error) {
            if (error instanceof APIError) {
                throw error
            }
            throw new APIError('Falha de comunicacao com API')
        }
    }

}