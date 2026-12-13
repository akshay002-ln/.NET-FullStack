export function Required(target: any, propertyKey: string): void {
    Object.defineProperty(target, propertyKey, {
        get: function (this: any) {
            return this["_" + propertyKey];
        },
        set: function (this: any, newValue: any) {
            if (newValue === null || newValue === undefined || String(newValue).trim() === "") {
                console.log(propertyKey, "cannot be empty");
            } else {
                this["_" + propertyKey] = newValue;
            }
        }
    });
}