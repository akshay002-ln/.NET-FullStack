import Employee, { EmpId } from "./Employee";

export default class Manager extends Employee {
    teamSize: number;

    constructor(empId: EmpId, name: string, email: string, salary: number, isActive: boolean, address: { city: string; state: string }, teamSize: number, phone?: number) {
        super(empId, name, email, salary, isActive, address, phone);
        this.teamSize = teamSize;
    }

    displayManager(): void {
        console.log("Manager:", this.name, "Team Size:", this.teamSize);
    }
}