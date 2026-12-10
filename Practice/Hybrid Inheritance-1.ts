interface Employee {
    id: number;
    name: string;
    salary: number;
    displayDetails(): void;
    calculateSalary(): void;
}

interface Developer extends Employee {
    writeCode(): void;
    debugCode(): void;
}

interface Tester extends Employee {
    manualTesting(): void;
    reportBug(): void;
}

interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}

interface AutomationTester extends Tester {
    writeTestScript(): void;
    executeScript(): void;
}

class ProjectLead implements SeniorDeveloper, AutomationTester {
    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
    }

    calculateSalary(): void {
        console.log(`${this.name}'s annual salary is ${this.salary * 12}`);
    }

    writeCode(): void {
        console.log(`${this.name} is writing code...`);
    }

    debugCode(): void {
        console.log(`${this.name} is debugging the code...`);
    }

    manualTesting(): void {
        console.log(`${this.name} is performing manual testing...`);
    }

    reportBug(): void {
        console.log(`${this.name} reported a bug...`);
    }

    reviewCode(): void {
        console.log(`${this.name} is reviewing the team's code...`);
    }

    designSystem(): void {
        console.log(`${this.name} is designing the system architecture...`);
    }

    writeTestScript(): void {
        console.log(`${this.name} is writing automation test scripts...`);
    }

    executeScript(): void {
        console.log(`${this.name} is executing automation scripts...`);
    }
    assignTasks(): void {
        console.log(`${this.name} is assigning tasks to the team...`);
    }

    monitorProject(): void {
        console.log(`${this.name} is monitoring project progress...`);
    }

    generateReport(): void {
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