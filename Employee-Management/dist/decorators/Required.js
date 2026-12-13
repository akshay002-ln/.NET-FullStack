"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
function Required(target, propertyKey) {
    Object.defineProperty(target, propertyKey, {
        get: function () {
            return this["_" + propertyKey];
        },
        set: function (newValue) {
            if (newValue === null || newValue === undefined || String(newValue).trim() === "") {
                console.log(propertyKey, "cannot be empty");
            }
            else {
                this["_" + propertyKey] = newValue;
            }
        }
    });
}
//# sourceMappingURL=Required.js.map