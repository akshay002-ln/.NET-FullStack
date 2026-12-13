"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(deptId, deptName, skills) {
        this.deptId = deptId;
        this.deptName = deptName;
        this.skills = skills;
    }
    displayDept() {
        console.log("Department:", this.deptId, this.deptName, this.skills);
    }
}
exports.Department = Department;
//# sourceMappingURL=Department.js.map