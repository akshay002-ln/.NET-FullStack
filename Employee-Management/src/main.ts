import Employee from "./models/Employee";
import Manager from "./models/Manager";
import { Department } from "./models/Department";
import { EmployeeService } from "./services/EmployeeService";

let dept = new Department(1, "IT", ["TypeScript", "C#", "SQL"]);
dept.displayDept();

let service = new EmployeeService();
let e1 = new Employee(239, "Akshay", "akshay@gmail.com", 45000, true, { city: "Vijayawada", state: "AP" }, 9876543210);
let e2 = new Employee("EMP225", "Vishnu", "vishnu@gmail.com", 50000, true, { city: "Khammam", state: "TS" });
new Employee(203, "Kiran", "", 35000, false, { city: "Guntur", state: "AP" });

let m1 = new Manager(301, "Abhi", "abhi@gmail.com", 85000, true, { city: "Keralam", state: "KS" }, 8);

service.addEmployee(e1);
service.addEmployee(e2);
service.addEmployee(m1);
service.updateSalary(239, 55000);

let list = service.getAllEmployees();
for (let emp of list) {
    emp.display();
}
m1.displayManager();