import Employee, { EmpId } from "../models/Employee";
export declare class EmployeeService {
    employees: Employee[];
    addEmployee(emp: Employee): void;
    updateSalary(empId: EmpId, newSalary: number): boolean;
    getAllEmployees(): Employee[];
}
//# sourceMappingURL=EmployeeService.d.ts.map