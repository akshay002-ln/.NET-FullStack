export class Product {
    private productId: number;
    private productName: string;
    private price: number;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }

    public getProductId(): number {
        return this.productId;
    }

    public setProductId(productId: number): void {
        this.productId = productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public setProductName(productName: string): void {
        this.productName = productName;
    }

    public getPrice(): number {
        return this.price;
    }

    public setPrice(price: number): void {
        if (price < 0) {
            console.log("Invalid price: Product price cannot be negative");
        } else {
            this.price = price;
        }
    }

    public displayProduct(): void {
        console.log(`ID: ${this.productId} | Name: ${this.productName} | Price: Rs.${this.price}`);
    }
}