// import { callUsers } from "./model/Users.js";
// import { Product } from "./model/Product.js";
// import { Order } from "./model/Order.js";
// import { College } from "./decorator/College.js";
// import { Subject } from "./decorator/Subject.js";
// let user = callUsers({ name: "sai", phoneNo: 9874561230, address: "New York",age: 25, email: "sai@gmail.com" });
// console.log(user);
// class Display extends Product {
//     static callProductProperties() {
//         let p1 = new Product({ name: "laptop", brand: "Hp", price: 5200 });
//         console.log(p1.getProducts());
//         p1.productDetails.name = "Mobile";
//         p1.productDetails.brand = "One Plus";
//         console.log("Updated Product Name :", p1.getProducts());
//     }
// }   
// Display.callProductProperties()
// let o1 = new Order({orderId: 101, orderStatus: "Confirmed", orderDate: "11-12-2026", userId: 543215648312, payment: "Cash on Delivery" });
// console.log(o1.getOrder());
// o1.displayPayment();
// let college = new College("Gudlavalleru Engineering College");
// let subject = new Subject("M1");
// console.log(college);
// console.log(subject);
import { Employee } from "./decorator/AuthUser.js";
let emp1 = new Employee();
emp1.login("admin@gmail.com", "admin@123");
emp1.login("user@gmail.com", "user@123");
emp1.login("vishnu@gmail.com", "vishnu@123");
//# sourceMappingURL=main.js.map