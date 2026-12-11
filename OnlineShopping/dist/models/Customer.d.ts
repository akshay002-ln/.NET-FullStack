import { User } from "./User";
import { Product } from "./Product";
export declare class Customer extends User {
    constructor(userId: number, name: string, email: string);
    displayRole(): void;
    viewProducts(products: Product[]): void;
    placeOrder(productName: string): string;
    placeOrder(productName: string, quantity: number): string;
    placeOrder(productName: string, quantity: number, couponCode: string): string;
}
//# sourceMappingURL=Customer.d.ts.map