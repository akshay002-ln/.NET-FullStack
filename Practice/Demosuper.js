
class Demo {
    constructor(title) {
        this.title = title;
    }

    display() {
        console.log(`Title: ${this.title}`);
    }
}

class Test extends Demo {
    constructor(title) {
        super(title);
    }

    testMethod() {
        console.log("This is Sub Class");
    }
}

class Project extends Test {
    constructor(title, projectName) {
        super(title);
        this.projectName = projectName;
    }

    projectProperties() {
        console.log("This is Sub-Most Class");
        console.log(`Project: ${this.projectName}`);
    }

    displayProject() {
        this.display();
        this.testMethod();
        this.projectProperties();
    }
}

const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
