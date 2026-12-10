// University Management System
class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    displayDetails(): void {
        console.log(this.name, this.age);
    }
}
class Student extends Person {
    rollNo: number;
    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass(): void {
        console.log(this.name, "attending class");
    }
}
class Teacher extends Person {
    subject: string;
    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }
    teach(): void {
        console.log(this.name, "teaching", this.subject);
    }
}
interface Researcher {
    conductResearch(): void;
}
class ResearchStudent extends Student implements Researcher {
    researchTopic: string;
    constructor(name: string, age: number, rollNo: number, researchTopic: string) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    conductResearch(): void {
        console.log("Researching", this.researchTopic);
    }
    writeThesis(): void {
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
    userId: number;
    name: string;
    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }
    login(): void {
        console.log(this.name, "logged in");
    }
    logout(): void {
        console.log(this.name, "logged out");
    }
}
class Customer extends User {
    placeOrder(): void {
        console.log("Order placed");
    }
    viewOrders(): void {
        console.log("Viewing orders");
    }
}
class Seller extends User {
    addProduct(): void {
        console.log("Product added");
    }
    manageProducts(): void {
        console.log("Managing products");
    }
}
class PremiumCustomer extends Customer {
    discount: number;
    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }
    applyDiscount(): void {
        console.log("Discount:", this.discount + "%");
    }
}
interface Payable {
    makePayment(): void;
}
class PremiumBuyer extends PremiumCustomer implements Payable {
    membership: string;
    constructor(userId: number, name: string, discount: number, membership: string) {
        super(userId, name, discount);
        this.membership = membership;
    }
    buyProduct(): void {
        console.log(this.name, "bought product");
    }
    makePayment(): void {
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