"use strict";
class SmartPhone {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    makeCall() {
        console.log("Calling from", this.brand);
    }
    takePhoto() {
        console.log("Taking photo");
    }
    recordVideo() {
        console.log("Recording video");
    }
    playMusic() {
        console.log("Playing music");
    }
    stopMusic() {
        console.log("Stopping music");
    }
}
let p = new SmartPhone("iQOO");
p.makeCall();
p.takePhoto();
p.recordVideo();
p.playMusic();
p.stopMusic();
class Payment {
    amount;
    transactionId;
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment() {
        console.log("Paid:", this.amount, this.transactionId);
    }
    printReceipt() {
        console.log("Receipt printed:", this.transactionId);
    }
    processRefund() {
        console.log("Refund processed:", this.amount);
    }
}
let pay = new Payment(1500, "TXN101");
pay.makePayment();
pay.printReceipt();
pay.processRefund();
