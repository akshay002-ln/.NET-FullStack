export type EmpId = number | string;
export interface EmployeeType {
    empId: EmpId;
    name: string;
    email: string;
    salary: number;
    isActive: boolean;
    address: {
        city: string;
        state: string;
    };
    phone?: number;
}
export default class Employee implements EmployeeType {
    empId: EmpId;
    name: string;
    email: string;
    salary: number;
    isActive: boolean;
    address: {
        city: string;
        state: string;
    };
    phone?: number;
    constructor(empId: EmpId, name: string, email: string, salary: number, isActive: boolean, address: {
        city: string;
        state: string;
    }, phone?: number);
    display(): void;
}
//# sourceMappingURL=Employee.d.ts.map