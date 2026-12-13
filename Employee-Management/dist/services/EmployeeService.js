"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(emp) {
        this.employees.push(emp);
        console.log("Employee Added:", emp.name);
    }
    updateSalary(empId, newSalary) {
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
    getAllEmployees() {
        return this.employees;
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
//# sourceMappingURL=EmployeeService.js.map