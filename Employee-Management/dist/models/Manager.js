"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(empId, name, email, salary, isActive, address, teamSize, phone) {
        super(empId, name, email, salary, isActive, address, phone);
        this.teamSize = teamSize;
    }
    displayManager() {
        console.log("Manager:", this.name, "Team Size:", this.teamSize);
    }
}
exports.default = Manager;
//# sourceMappingURL=Manager.js.map