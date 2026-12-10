interface Transaction {
    UPI(totalPrice: number): boolean;
    netBanking(totalPrice: number): boolean;
    cardPayment(totalPrice: number): boolean;
}

abstract class UPIPaymentProcess implements Transaction {
    UPI(totalPrice: number): boolean {
        console.log(totalPrice, "Payment Process using UPI");
        return true;
    }
    abstract netBanking(totalPrice: number): boolean;
    abstract cardPayment(totalPrice: number): boolean;
}

abstract class NetBankingPaymentProcess extends UPIPaymentProcess {
    netBanking(totalPrice: number): boolean {
        console.log(totalPrice, "Payment Process using netBanking");
        return true;
    }
    abstract cardPayment(totalPrice: number): boolean;
}

class cardPaymentProcess extends NetBankingPaymentProcess {
    cardPayment(totalPrice: number): boolean {
        console.log(totalPrice, "Payment Process using Card");
        return true;
    }
}

class PaymentProcess extends cardPaymentProcess {

}

let p1 = new PaymentProcess();
p1.UPI(4500);
p1.netBanking(5000);
p1.cardPayment(95000);