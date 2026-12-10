"use strict";
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log(this.name, this.age);
    }
}
class Student extends Person {
    rollNo;
    course;
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    displayStudent() {
        console.log(this.rollNo, this.course);
    }
}
class GraduateStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    writeThesis() {
        console.log("Writing thesis on", this.researchTopic);
    }
    publishPaper() {
        console.log("Published paper on", this.researchTopic);
    }
}
let g = new GraduateStudent("Akshay", 20, 1239, "B.Tech", "IoT");
g.displayPerson();
g.displayStudent();
g.writeThesis();
g.publishPaper();
