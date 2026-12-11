import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";
export declare class Admin extends User implements ProductOperations {
    private productStorage;
    constructor(userId: number, name: string, email: string, productStorage: Storage<Product>);
    displayRole(): void;
    addProduct(product: Product): void;
    updateProduct(productId: number, newName: string, newPrice: number): void;
    deleteProduct(productId: number): void;
}
//# sourceMappingURL=Admin.d.ts.map