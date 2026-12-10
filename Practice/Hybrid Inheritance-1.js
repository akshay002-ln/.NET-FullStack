"use strict";
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
    }
    calculateSalary() {
        console.log(`${this.name}'s annual salary is ${this.salary * 12}`);
    }
    writeCode() {
        console.log(`${this.name} is writing code...`);
    }
    debugCode() {
        console.log(`${this.name} is debugging the code...`);
    }
    manualTesting() {
        console.log(`${this.name} is performing manual testing...`);
    }
    reportBug() {
        console.log(`${this.name} reported a bug...`);
    }
    reviewCode() {
        console.log(`${this.name} is reviewing the team's code...`);
    }
    designSystem() {
        console.log(`${this.name} is designing the system architecture...`);
    }
    writeTestScript() {
        console.log(`${this.name} is writing automation test scripts...`);
    }
    executeScript() {
        console.log(`${this.name} is executing automation scripts...`);
    }
    assignTasks() {
        console.log(`${this.name} is assigning tasks to the team...`);
    }
    monitorProject() {
        console.log(`${this.name} is monitoring project progress...`);
    }
    generateReport() {
        console.log(`${this.name} is generating the project report...`);
    }
}
let lead = new ProjectLead(101, "Vinay", 85000);
lead.displayDetails();
lead.calculateSalary();
lead.writeCode();
lead.debugCode();
lead.manualTesting();
lead.reportBug();
lead.reviewCode();
lead.designSystem();
lead.writeTestScript();
lead.executeScript();
lead.assignTasks();
lead.monitorProject();
lead.generateReport();
