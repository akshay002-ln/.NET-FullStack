"use strict";
// University Management System
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log(this.name, this.age);
    }
}
class Student extends Person {
    rollNo;
    constructor(name, age, rollNo) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass() {
        console.log(this.name, "attending class");
    }
}
class Teacher extends Person {
    subject;
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log(this.name, "teaching", this.subject);
    }
}
class ResearchStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, researchTopic) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        console.log("Researching", this.researchTopic);
    }
    writeThesis() {
        console.log("Writing thesis on", this.researchTopic);
    }
}
let t = new Teacher("Ashok", 30, "TypeScript");
t.displayDetails();
t.teach();
let rs = new ResearchStudent("Akshay", 20, 1239, "ML");
rs.displayDetails();
rs.attendClass();
rs.conductResearch();
rs.writeThesis();
// E-Commerce Application
class User {
    userId;
    name;
    constructor(userId, name) {
        this.userId = userId;
        this.name = name;
    }
    login() {
        console.log(this.name, "logged in");
    }
    logout() {
        console.log(this.name, "logged out");
    }
}
class Customer extends User {
    placeOrder() {
        console.log("Order placed");
    }
    viewOrders() {
        console.log("Viewing orders");
    }
}
class Seller extends User {
    addProduct() {
        console.log("Product added");
    }
    manageProducts() {
        console.log("Managing products");
    }
}
class PremiumCustomer extends Customer {
    discount;
    constructor(userId, name, discount) {
        super(userId, name);
        this.discount = discount;
    }
    applyDiscount() {
        console.log("Discount:", this.discount + "%");
    }
}
class PremiumBuyer extends PremiumCustomer {
    membership;
    constructor(userId, name, discount, membership) {
        super(userId, name, discount);
        this.membership = membership;
    }
    buyProduct() {
        console.log(this.name, "bought product");
    }
    makePayment() {
        console.log("Payment done");
    }
}
let s = new Seller(1, "Ravi");
s.login();
s.addProduct();
s.manageProducts();
s.logout();
let b = new PremiumBuyer(2, "Akshay", 10, "Gold");
b.login();
b.placeOrder();
b.applyDiscount();
b.buyProduct();
b.makePayment();
b.viewOrders();
b.logout();
