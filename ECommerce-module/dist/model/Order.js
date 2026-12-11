export class Order {
    constructor(orderDetails) {
        this.orderDetails = orderDetails;
    }
    getOrder() {
        return this.orderDetails;
    }
    displayPayment() {
        console.log("Payment :", this.orderDetails.payment);
    }
}
//# sourceMappingURL=Order.js.map