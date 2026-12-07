(function (username, password) {
    console.log(username);
    console.log(password);
    return username + password;
})("admin@ibm.com", "mee@123")


//Arrow Function [ES-6]
let arrowFunction = (n, m) => {
    let num = 10;
    console.log(num);
    console.log(n, m);
    console.log("This is an Arrow Function");
}
arrowFunction(true, "laptop")


//Nested Function
function outerFun() {
    let num = 10;
    console.log(num)
    console.log("This is an Outer Function");
    function innerFun() {
        console.log("This is an Inner Function");
    }
    innerFun();
}

outerFun()

function login() {
    console.log("User login successfully");
}

function register() {
    console.log("User registered successfully");
}

function homePage(signUp, SignIn) {
    console.log("This is a Home Page");
    signUp();
    SignIn();
}

homePage(register, login)


function display(getEmpDetails) {
    console.log(getEmpDetails);
    return getEmpDetails();

}

display(function () {
    console.log({ name: "John", age: 30, role: "Developer", salary: 50000, email: "john@ibm.com" });
})

result()


function* generatorFun(){
    yield a=10;
    yield b=20;
    console.log("This is a Generator Function");
    yield c=90;
}

let result = generatorFun();
console.log(result.next());
console.log(result.next());
console.log(result.next());
console.log(result.next());