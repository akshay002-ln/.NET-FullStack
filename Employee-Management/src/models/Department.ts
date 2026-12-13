export class Department {
    deptId: number;
    deptName: string;
    skills: string[];

    constructor(deptId: number, deptName: string, skills: string[]) {
        this.deptId = deptId;
        this.deptName = deptName;
        this.skills = skills;
    }

    displayDept(): void {
        console.log("Department:", this.deptId, this.deptName, this.skills);
    }
}