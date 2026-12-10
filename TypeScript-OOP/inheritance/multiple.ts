interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}
interface MediaPlayer {
    playMusic(): void;
    stopMusic(): void;
}
class SmartPhone implements Camera, MediaPlayer {
    brand: string;
    constructor(brand: string) {
        this.brand = brand;
    }
    makeCall(): void {
        console.log("Calling from", this.brand);
    }
    takePhoto(): void {
        console.log("Taking photo");
    }
    recordVideo(): void {
        console.log("Recording video");
    }
    playMusic(): void {
        console.log("Playing music");
    }
    stopMusic(): void {
        console.log("Stopping music");
    }
}

let p = new SmartPhone("iQOO");
p.makeCall();
p.takePhoto();
p.recordVideo();
p.playMusic();
p.stopMusic();

interface Printable {
    printReceipt(): void;
}
interface Refundable {
    processRefund(): void;
}
class Payment implements Printable, Refundable {
    amount: number;
    transactionId: string;
    constructor(amount: number, transactionId: string) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment(): void {
        console.log("Paid:", this.amount, this.transactionId);
    }
    printReceipt(): void {
        console.log("Receipt printed:", this.transactionId);
    }
    processRefund(): void {
        console.log("Refund processed:", this.amount);
    }
}

let pay = new Payment(1500, "TXN101");
pay.makePayment();
pay.printReceipt();
pay.processRefund();