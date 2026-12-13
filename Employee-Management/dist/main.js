"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Manager_1 = __importDefault(require("./models/Manager"));
const Department_1 = require("./models/Department");
const EmployeeService_1 = require("./services/EmployeeService");
let dept = new Department_1.Department(1, "IT", ["TypeScript", "C#", "SQL"]);
dept.displayDept();
let service = new EmployeeService_1.EmployeeService();
let e1 = new Employee_1.default(239, "Akshay", "akshay@gmail.com", 45000, true, { city: "Vijayawada", state: "AP" }, 9876543210);
let e2 = new Employee_1.default("EMP225", "Vishnu", "vishnu@gmail.com", 50000, true, { city: "Khammam", state: "TS" });
new Employee_1.default(203, "Kiran", "", 35000, false, { city: "Guntur", state: "AP" });
let m1 = new Manager_1.default(301, "Abhi", "abhi@gmail.com", 85000, true, { city: "Keralam", state: "KS" }, 8);
service.addEmployee(e1);
service.addEmployee(e2);
service.addEmployee(m1);
service.updateSalary(239, 55000);
let list = service.getAllEmployees();
for (let emp of list) {
    emp.display();
}
m1.displayManager();
//# sourceMappingURL=main.js.map