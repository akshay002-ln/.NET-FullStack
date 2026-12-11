"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    let orderNumber = 100;
    function calculateDiscount(price, discountPercent) {
        return (price * discountPercent) / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity, discountPercent = 0) {
        let subTotal = price * quantity;
        let discount = calculateDiscount(subTotal, discountPercent);
        return subTotal - discount;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        orderNumber++;
        return "ORD" + orderNumber;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
//# sourceMappingURL=ShoppingUtils.js.map