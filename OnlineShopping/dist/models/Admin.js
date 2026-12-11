"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email, productStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }
    displayRole() {
        console.log(`Role: Admin | Name: ${this.name} | ID: ${this.userId}`);
    }
    addProduct(product) {
        this.productStorage.addItem(product);
        console.log("Product added:", product.getProductName());
    }
    updateProduct(productId, newName, newPrice) {
        let products = this.productStorage.getAllItems();
        for (let i = 0; i < products.length; i++) {
            const product = products[i];
            if (product && product.getProductId() === productId) {
                product.setProductName(newName);
                product.setPrice(newPrice);
                console.log("Product updated:", product.getProductName(), "New Price:", product.getPrice());
                return;
            }
        }
        console.log("Product not found");
    }
    deleteProduct(productId) {
        let products = this.productStorage.getAllItems();
        for (let i = 0; i < products.length; i++) {
            const product = products[i];
            if (product && product.getProductId() === productId) {
                console.log("Product deleted:", product.getProductName());
                products.splice(i, 1);
                return;
            }
        }
        console.log("Product not found");
    }
}
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map