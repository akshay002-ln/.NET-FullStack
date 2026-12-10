class BankAccount {
    accountNumber: string;
    balance: number;
    constructor(accountNumber: string, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount: number): void {
        this.balance += amount;
        console.log("Deposited:", amount, "Balance:", this.balance);
    }
    withdraw(amount: number): void {
        this.balance -= amount;
        console.log("Withdrawn:", amount, "Balance:", this.balance);
    }
}

class SavingsAccount extends BankAccount {
    interestRate: number;
    constructor(accountNumber: string, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    calculateInterest(): void {
        console.log("Interest:", (this.balance * this.interestRate) / 100);
    }
}

class CurrentAccount extends BankAccount {
    overdraftLimit: number;
    constructor(accountNumber: string, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    checkOverdraft(): void {
        console.log("Overdraft limit:", this.overdraftLimit);
    }
}

let s = new SavingsAccount("SAV101", 5000, 5);
s.deposit(1000);
s.withdraw(500);
s.calculateInterest();

let c = new CurrentAccount("CUR202", 10000, 5000);
c.deposit(2000);
c.withdraw(1500);
c.checkOverdraft();