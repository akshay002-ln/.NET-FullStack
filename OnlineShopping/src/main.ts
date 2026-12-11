import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

let productStorage = new Storage<Product>();
let customerStorage = new Storage<Customer>();
let orderStorage = new Storage<string>();

let admin = new Admin(1, "Ashok", "ashok@gmail.com", productStorage);
let c1 = new Customer(101, "Akshay", "akshay@gmail.com");
let c2 = new Customer(102, "Ravi", "ravi@gmail.com");

customerStorage.addItem(c1);
customerStorage.addItem(c2);

console.log("Users & Role");
admin.login();
admin.displayRole();
c1.login();
c1.displayRole();

console.log("Public Customer ID:", c1.userId);

console.log("\nAdmin Operations");
let p1 = new Product(1, "Laptop", 55000);
let p2 = new Product(2, "Headphones", 2000);
let p3 = new Product(3, "Mouse", 800);

admin.addProduct(p1);
admin.addProduct(p2);
admin.addProduct(p3);

p2.setPrice(-500);

admin.updateProduct(2, "Wireless Headphones", 2500);
admin.deleteProduct(3);

console.log("\nCustomer Viewing Products");
c1.viewProducts(productStorage.getAllItems());

console.log("\nPlacing Orders");
let o1 = c1.placeOrder("Laptop");
let o2 = c1.placeOrder("Wireless Headphones", 2);
let o3 = c2.placeOrder("Laptop", 1, "SAVE10");

orderStorage.addItem(o1);
orderStorage.addItem(o2);
orderStorage.addItem(o3);

console.log("\nShoppingUtils Calculations");
let laptopPrice = productStorage.getItem(0)!.getPrice();
let discount = ShoppingUtils.calculateDiscount(laptopPrice, 10);
let finalTotal = ShoppingUtils.calculateTotal(laptopPrice, 1, 10);
console.log("Laptop Price:", laptopPrice);
console.log("10% Discount:", discount);
console.log("Final Total:", finalTotal);

console.log("\nGeneric Storage Data");
console.log("Total Products Stored:", productStorage.getAllItems().length);
console.log("Total Customers Stored:", customerStorage.getAllItems().length);
console.log("First Customer Email:", customerStorage.getItem(0)!.getEmail());
console.log("Total Orders Stored:", orderStorage.getAllItems().length);
console.log("All Orders:", orderStorage.getAllItems());