import Employee, { EmpId } from "./Employee";
export default class Manager extends Employee {
    teamSize: number;
    constructor(empId: EmpId, name: string, email: string, salary: number, isActive: boolean, address: {
        city: string;
        state: string;
    }, teamSize: number, phone?: number);
    displayManager(): void;
}
//# sourceMappingURL=Manager.d.ts.map