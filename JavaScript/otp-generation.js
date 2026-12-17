let num = 1000000;

let intervalId = setInterval(() => {
    console.log(Math.floor(Math.random() * num));
    num = num / 10;
    if (num == 1) {
        clearInterval(intervalId);
    }
}, 1000);