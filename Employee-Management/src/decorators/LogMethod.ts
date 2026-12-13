export function LogMethod(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log("Method Name:", propertyKey);
    let originalMethod = descriptor.value;
    descriptor.value = function (this: any, ...a: any[]) {
        console.log("Method started");
        let result = originalMethod.apply(this, a);
        console.log("Method Completed");
        return result;
    };
}