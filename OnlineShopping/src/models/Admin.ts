import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {
    private productStorage: Storage<Product>;

    constructor(userId: number, name: string, email: string, productStorage: Storage<Product>) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }

    public displayRole(): void {
        console.log(`Role: Admin | Name: ${this.name} | ID: ${this.userId}`);
    }

    public addProduct(product: Product): void {
        this.productStorage.addItem(product);
        console.log("Product added:", product.getProductName());
    }

    public updateProduct(productId: number, newName: string, newPrice: number): void {
        let products = this.productStorage.getAllItems();
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            if (product && product.getProductId() === productId) {
                product.setProductName(newName);
                product.setPrice(newPrice);
                console.log("Product updated:", product.getProductName(), "New Price:", product.getPrice());
                return;
            }
        }
        console.log("Product not found");
    }

    public deleteProduct(productId: number): void {
        let products = this.productStorage.getAllItems();
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            if (product && product.getProductId() === productId) {
                console.log("Product deleted:", product.getProductName());
                products.splice(i, 1);
                return;
            }
        }
        console.log("Product not found");
    }
}