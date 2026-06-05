import { StoreApiService } from "./services/StoreApiService";
import { formatProduct, createSeparator } from "./utils/textFormatters";
import { APIError } from "./models/CustomError";

async function main() {
    console.log("Iniciando a aplicação PC Box Store...");
    console.log(createSeparator());

    // Instancia o serviço de API
    const storeService = new StoreApiService();

    try {
        // Exemplo 1: Buscando um produto específico pelo ID
        console.log("\nBuscando o produto com ID 1:");
        const singleProduct = await storeService.getProductById(1);
        console.log(formatProduct(singleProduct));

        // Exemplo 2: Buscando todos os produtos (mostrando apenas os 3 primeiros)
        console.log("\nBuscando a lista completa de produtos (exibindo os 3 primeiros):");
        const allProducts = await storeService.getAllProducts();
        
        const topProducts = allProducts.slice(0, 3);
        topProducts.forEach(product => console.log(formatProduct(product)));

    } catch (error) {
        if (error instanceof APIError) {
            console.error(`\n[Erro da API]: ${error.message}`);
        } else {
            console.error("\n[Erro inesperado]:", error);
        }
    }
}

main();