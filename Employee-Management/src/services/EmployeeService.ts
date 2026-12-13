import Employee, { EmpId } from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export class EmployeeService {
    employees: Employee[] = [];

    @LogMethod
    addEmployee(emp: Employee): void {
        this.employees.push(emp);
        console.log("Employee Added:", emp.name);
    }

    @LogMethod
    updateSalary(empId: EmpId, newSalary: number): boolean {
        for (let emp of this.employees) {
            if (emp.empId === empId) {
                emp.salary = newSalary;
                console.log("Salary Updated:", emp.name, emp.salary);
                return true;
            }
        }
        console.log("Employee Not Found");
        return false;
    }

    getAllEmployees(): Employee[] {
        return this.employees;
    }
}