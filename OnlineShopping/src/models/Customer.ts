import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(`Role: Customer | Name: ${this.name} | ID: ${this.userId}`);
    }

    public viewProducts(products: Product[]): void {
        console.log("--- Available Products ---");
        for (let i = 0; i < products.length; i++) {
            products[i]?.displayProduct();
        }
    }

    public placeOrder(productName: string): string;
    public placeOrder(productName: string, quantity: number): string;
    public placeOrder(productName: string, quantity: number, couponCode: string): string;

    public placeOrder(productName: string, quantity?: number, couponCode?: string): string {
        let orderId = ShoppingUtils.generateOrderId();

        if (quantity !== undefined && couponCode !== undefined) {
            let order = `${orderId} | Customer: ${this.name} | Product: ${productName} | Qty: ${quantity} | Coupon: ${couponCode}`;
            console.log(order);
            return order;
        } else if (quantity !== undefined) {
            let order = `${orderId} | Customer: ${this.name} | Product: ${productName} | Qty: ${quantity}`;
            console.log(order);
            return order;
        } else {
            let order = `${orderId} | Customer: ${this.name} | Product: ${productName} | Qty: 1`;
            console.log(order);
            return order;
        }
    }
}