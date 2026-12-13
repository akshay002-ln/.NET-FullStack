"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(target, propertyKey, descriptor) {
    console.log("Method Name:", propertyKey);
    let originalMethod = descriptor.value;
    descriptor.value = function (...a) {
        console.log("Method started");
        let result = originalMethod.apply(this, a);
        console.log("Method Completed");
        return result;
    };
}
//# sourceMappingURL=LogMethod.js.map