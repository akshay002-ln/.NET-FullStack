"use strict";
// 1. Online Payment Application
class Payment {
    amount;
    constructor(amount) {
        this.amount = amount;
    }
    pay() {
        console.log("Paying", this.amount);
    }
}
class UPI extends Payment {
    upiId;
    constructor(amount, upiId) {
        super(amount);
        this.upiId = upiId;
    }
    pay() {
        console.log("Paid", this.amount, "via UPI:", this.upiId);
    }
}
class CreditCard extends Payment {
    cardNumber;
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    pay() {
        console.log("Paid", this.amount, "via Card:", this.cardNumber);
    }
}
class NetBanking extends Payment {
    bankName;
    constructor(amount, bankName) {
        super(amount);
        this.bankName = bankName;
    }
    pay() {
        console.log("Paid", this.amount, "via NetBanking:", this.bankName);
    }
}
// 2. Food Delivery Application
class Restaurant {
    restaurantName;
    constructor(restaurantName) {
        this.restaurantName = restaurantName;
    }
    prepareFood() {
        console.log("Preparing food");
    }
}
class PizzaRestaurant extends Restaurant {
    pizzaType;
    constructor(restaurantName, pizzaType) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    prepareFood() {
        console.log(this.restaurantName, "making", this.pizzaType, "Pizza");
    }
}
class BiryaniRestaurant extends Restaurant {
    biryaniType;
    constructor(restaurantName, biryaniType) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    prepareFood() {
        console.log(this.restaurantName, "making", this.biryaniType, "Biryani");
    }
}
class BurgerRestaurant extends Restaurant {
    burgerType;
    constructor(restaurantName, burgerType) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    prepareFood() {
        console.log(this.restaurantName, "making", this.burgerType, "Burger");
    }
}
class Customer {
    customerId;
    name;
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(p) {
        p.pay();
    }
    placeOrder(r) {
        r.prepareFood();
    }
}
let c = new Customer(1, "Akshay");
c.makePayment(new UPI(500, "akshay@upi"));
c.makePayment(new CreditCard(2000, "1234-5678"));
c.makePayment(new NetBanking(1000, "SBI"));
c.placeOrder(new PizzaRestaurant("Dominos", "Cheese"));
c.placeOrder(new BiryaniRestaurant("Paradise", "Chicken"));
c.placeOrder(new BurgerRestaurant("KFC", "Veg"));
