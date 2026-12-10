"use strict";
class StartApplication {
    paymentProcess() {
        console.log("Payment process logic present here to send and receive payments...");
    }
    postStatus() {
        console.log("User post videos , audios , text as here status ...");
    }
    calling() {
        console.log("user calling..");
    }
    receiving() {
        console.log("User receiving call ");
    }
    liveLocationShare(x, y) {
        return [x, y];
    }
    currentLocationShare(x, y) {
        return [x, y];
    }
    run() {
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
