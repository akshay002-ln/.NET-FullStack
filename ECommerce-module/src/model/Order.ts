import { OrderType } from "../types/OrderType.js";

export class Order {
    orderDetails: OrderType;

    constructor(orderDetails: OrderType) {
        this.orderDetails = orderDetails;
    }

    public getOrder(): OrderType {
        return this.orderDetails;
    }

    public displayPayment(): void {
        console.log("Payment :", this.orderDetails.payment);
    }
}