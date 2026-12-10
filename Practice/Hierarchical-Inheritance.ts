abstract class Person {
    name?: string;
    age?: number;
    email?: string;
    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    abstract displayDetails(): void;
}

class Student extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    study(): void {
        console.log(`${this.name} studied Well...`);
    }
    writeExam(): void {
        console.log(`${this.name} done there Exam...`);
    }
}

class Staff extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    teach(): void {
        console.log(`${this.name} is teaching the class...`);
    }
    evaluate(): void {
        console.log(`${this.name} is evaluating the exam papers...`);
    }
}

class Principle extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    manageCollege(): void {
        console.log(`${this.name} is managing the college...`);
    }
}

let std1 = new Student("vishnu", 25, "vishnu@gmail.com");
std1.displayDetails();
std1.study();
std1.writeExam();

let std2 = new Student("rani", 22, "rani@gmail.com");
std2.displayDetails();
std2.study();
std2.writeExam();

let staff1 = new Staff("akshay", 20, "akshay@gmail.com");
staff1.displayDetails();
staff1.teach();
staff1.evaluate();

let principle1 = new Principle("sai", 50, "sai@gmail.com");
principle1.displayDetails();
principle1.manageCollege();