"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreApiService = void 0;
const CustomError_1 = require("../models/CustomError");
class StoreApiService {
    baseUrl;
    constructor(baseUrl = 'https://fakestoreapi.com') {
        this.baseUrl = baseUrl;
    }
    async getAllProducts() {
        try {
            const response = await fetch(`${this.baseUrl}/products`);
            if (!response.ok) {
                throw new CustomError_1.APIError('Erro ao buscar produtos');
            }
            const products = await response.json();
            return products;
        }
        catch (error) {
            if (error instanceof CustomError_1.APIError) {
                throw error;
            }
            throw new CustomError_1.APIError('Falha de comunicacao com API');
        }
    }
    async getProductById(id) {
        try {
            const response = await fetch(`${this.baseUrl}/products/${id}`);
            if (!response.ok) {
                throw new CustomError_1.APIError('Produto nao encontrado');
            }
            const product = await response.json();
            return product;
        }
        catch (error) {
            if (error instanceof CustomError_1.APIError) {
                throw error;
            }
            throw new CustomError_1.APIError('Falha de comunicacao com API');
        }
    }
}
exports.StoreApiService = StoreApiService;
//# sourceMappingURL=StoreApiService.js.map