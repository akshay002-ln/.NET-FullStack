import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export type EmpId = number | string;
export interface EmployeeType { empId: EmpId; name: string; email: string; salary: number; isActive: boolean; address: { city: string; state: string }; phone?: number; }

@LogClass
export default class Employee implements EmployeeType {
    @Required
    empId: EmpId;

    @Required
    name: string;

    @Required
    email: string;
    salary: number;
    isActive: boolean;
    address: { city: string; state: string };
    phone?: number;

    constructor(empId: EmpId, name: string, email: string, salary: number, isActive: boolean, address: { city: string; state: string }, phone?: number) {
        this.empId = empId;
        this.name = name;
        this.email = email;
        this.salary = salary;
        this.isActive = isActive;
        this.address = address;
        if (phone !== undefined) {
            this.phone = phone;
        }
    }

    display(): void {
        console.log(this.empId, this.name, this.email, this.salary, this.isActive, this.address.city);
    }
}