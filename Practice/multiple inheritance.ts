interface PaymentModel {
    paymentProcess(): void;
}
interface StatusModel {
    postStatus(): void;
}
interface VoiceCallModel {
    calling(): void;
    receiving(): void;
}
interface LocationShareModel {
    liveLocationShare(x: number, y: number): number[];
    currentLocationShare(x: number, y: number): number[];
}
class StartApplication implements PaymentModel, StatusModel, VoiceCallModel, LocationShareModel {
    paymentProcess(): void {
        console.log("Payment process logic present here to send and receive payments...");
    }

    postStatus(): void {
        console.log("User post videos , audios , text as here status ...");
    }

    calling(): void {
        console.log("user calling..");
    }

    receiving(): void {
        console.log("User receiving call ");
    }
    liveLocationShare(x: number, y: number): number[] {
        return [x, y];
    }
    currentLocationShare(x: number, y: number): number[] {
        return [x, y];
    }
    run(): void {
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();

        let currentLocation = this.currentLocationShare(5242.12, 5125.32);
        console.log("currentLocation: ", currentLocation);

        let liveLocation = this.liveLocationShare(4542.12, 2125.32);
        console.log("liveLocation: ", liveLocation);
    }
}

let v1 = new StartApplication();
v1.run();