// 1. Online Payment Application
class Payment {
    amount: number;
    constructor(amount: number) {
        this.amount = amount;
    }
    pay(): void {
        console.log("Paying", this.amount);
    }
}
class UPI extends Payment {
    upiId: string;
    constructor(amount: number, upiId: string) {
        super(amount);
        this.upiId = upiId;
    }
    pay(): void {
        console.log("Paid", this.amount, "via UPI:", this.upiId);
    }
}
class CreditCard extends Payment {
    cardNumber: string;
    constructor(amount: number, cardNumber: string) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    pay(): void {
        console.log("Paid", this.amount, "via Card:", this.cardNumber);
    }
}
class NetBanking extends Payment {
    bankName: string;
    constructor(amount: number, bankName: string) {
        super(amount);
        this.bankName = bankName;
    }
    pay(): void {
        console.log("Paid", this.amount, "via NetBanking:", this.bankName);
    }
}

// 2. Food Delivery Application
class Restaurant {
    restaurantName: string;
    constructor(restaurantName: string) {
        this.restaurantName = restaurantName;
    }
    prepareFood(): void {
        console.log("Preparing food");
    }
}
class PizzaRestaurant extends Restaurant {
    pizzaType: string;
    constructor(restaurantName: string, pizzaType: string) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    prepareFood(): void {
        console.log(this.restaurantName, "making", this.pizzaType, "Pizza");
    }
}
class BiryaniRestaurant extends Restaurant {
    biryaniType: string;
    constructor(restaurantName: string, biryaniType: string) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    prepareFood(): void {
        console.log(this.restaurantName, "making", this.biryaniType, "Biryani");
    }
}
class BurgerRestaurant extends Restaurant {
    burgerType: string;
    constructor(restaurantName: string, burgerType: string) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    prepareFood(): void {
        console.log(this.restaurantName, "making", this.burgerType, "Burger");
    }
}

class Customer {
    customerId: number;
    name: string;
    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(p: Payment): void {
        p.pay();
    }
    placeOrder(r: Restaurant): void {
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