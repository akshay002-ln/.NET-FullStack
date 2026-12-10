class AccountDetails { 
    private atmPin: number;
    private cardNumber: number;
    private cvv: number;
    constructor(cardNumber: number, atmPin: number, cvv: number) {
        this.atmPin = atmPin;
        this.cardNumber = cardNumber;
        this.cvv = cvv
    }

    public setAtmPin(atmPin: number) {
        this.atmPin = atmPin
    }

    public getCardDetails(): object {
        return {
            "cardNO": this.cardNumber,
            "CCV": this.cvv,
            "atmPIN": this.atmPin
        }
    }
}

let card1=new AccountDetails(98745612301,4561 ,251)

console.log(card1.getCardDetails());
card1.setAtmPin(5678)
console.log("Updated Pin Details:",card1.getCardDetails());