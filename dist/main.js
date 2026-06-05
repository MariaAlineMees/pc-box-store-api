"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const StoreApiService_1 = require("./services/StoreApiService");
const textFormatters_1 = require("./utils/textFormatters");
const CustomError_1 = require("./models/CustomError");
async function main() {
    console.log("Iniciando a aplicação PC Box Store...");
    console.log((0, textFormatters_1.createSeparator)());
    // Instancia o serviço de API
    const storeService = new StoreApiService_1.StoreApiService();
    try {
        // Exemplo 1: Buscando um produto específico pelo ID
        console.log("\nBuscando o produto com ID 1:");
        const singleProduct = await storeService.getProductById(1);
        console.log((0, textFormatters_1.formatProduct)(singleProduct));
        // Exemplo 2: Buscando todos os produtos (mostrando apenas os 3 primeiros)
        console.log("\nBuscando a lista completa de produtos (exibindo os 3 primeiros):");
        const allProducts = await storeService.getAllProducts();
        const topProducts = allProducts.slice(0, 3);
        topProducts.forEach(product => console.log((0, textFormatters_1.formatProduct)(product)));
    }
    catch (error) {
        if (error instanceof CustomError_1.APIError) {
            console.error(`\n[Erro da API]: ${error.message}`);
        }
        else {
            console.error("\n[Erro inesperado]:", error);
        }
    }
}
main();
//# sourceMappingURL=main.js.map