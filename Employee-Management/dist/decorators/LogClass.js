"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(target) {
    console.log("LogClass decorator executed");
    console.log("Class Name:", target.name);
}
//# sourceMappingURL=LogClass.js.map