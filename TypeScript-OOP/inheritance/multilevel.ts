class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    displayPerson(): void {
        console.log(this.name, this.age);
    }
}

class Student extends Person {
    rollNo: number;
    course: string;
    constructor(name: string, age: number, rollNo: number, course: string) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    displayStudent(): void {
        console.log(this.rollNo, this.course);
    }
}

class GraduateStudent extends Student {
    researchTopic: string;
    constructor(name: string, age: number, rollNo: number, course: string, researchTopic: string) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    writeThesis(): void {
        console.log("Writing thesis on", this.researchTopic);
    }
    publishPaper(): void {
        console.log("Published paper on", this.researchTopic);
    }
}

let g = new GraduateStudent("Akshay", 20, 1239, "B.Tech", "IoT");
g.displayPerson();
g.displayStudent();
g.writeThesis();
g.publishPaper();