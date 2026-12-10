import { Product } from "./model/Products.js";


class Display extends Product {
    getCall() {
        let p1 = new Product({ name: "mobile", price: 45000, brand: "oppo" });
        console.log(p1.getProducts());
    }
}