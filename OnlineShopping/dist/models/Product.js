"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }
    getProductId() {
        return this.productId;
    }
    setProductId(productId) {
        this.productId = productId;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(productName) {
        this.productName = productName;
    }
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (price < 0) {
            console.log("Invalid price: Product price cannot be negative");
        }
        else {
            this.price = price;
        }
    }
    displayProduct() {
        console.log(`ID: ${this.productId} | Name: ${this.productName} | Price: Rs.${this.price}`);
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map