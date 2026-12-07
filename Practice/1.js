function* generatorFun() {
    yield a = 10;
    yield b = 20;
    console.log("This is a Generator Function");
    yield c = 90;
}

let result = generatorFun();
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next());