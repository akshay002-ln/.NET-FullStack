"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    displayRole() {
        console.log(`Role: Customer | Name: ${this.name} | ID: ${this.userId}`);
    }
    viewProducts(products) {
        console.log("--- Available Products ---");
        for (let i = 0; i < products.length; i++) {
            products[i]?.displayProduct();
        }
    }
    placeOrder(productName, quantity, couponCode) {
        let orderId = ShoppingUtils_1.ShoppingUtils.generateOrderId();
        if (quantity !== undefined && couponCode !== undefined) {
            let order = `${orderId} | Customer: ${this.name} | Product: ${productName} | Qty: ${quantity} | Coupon: ${couponCode}`;
            console.log(order);
            return order;
        }
        else if (quantity !== undefined) {
            let order = `${orderId} | Customer: ${this.name} | Product: ${productName} | Qty: ${quantity}`;
            console.log(order);
            return order;
        }
        else {
            let order = `${orderId} | Customer: ${this.name} | Product: ${productName} | Qty: 1`;
            console.log(order);
            return order;
        }
    }
}
exports.Customer = Customer;
//# sourceMappingURL=Customer.js.map