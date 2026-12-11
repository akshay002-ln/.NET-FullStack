export namespace ShoppingUtils {
    let orderNumber: number = 100;

    export function calculateDiscount(price: number, discountPercent: number): number {
        return (price * discountPercent) / 100;
    }

    export function calculateTotal(price: number, quantity: number, discountPercent: number = 0): number {
        let subTotal = price * quantity;
        let discount = calculateDiscount(subTotal, discountPercent);
        return subTotal - discount;
    }

    export function generateOrderId(): string {
        orderNumber++;
        return "ORD" + orderNumber;
    }
}