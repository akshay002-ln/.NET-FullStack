function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log("Method Name", propertyKey);
    let originalMethod = descriptor.value;
    descriptor.value = function (...a: any[]) {
        console.log("Method started");
        if(a[0]==="admin@gmail.com"&&a[1]==="admin@123"){
            originalMethod.apply(this, a)
        }else{
            console.log("failed to login");
        }
        console.log("Method Completed");
    }
}

export class Employee {
    @log
    login(username:string, password:string) {
        console.log("Employee Logged In Successfully");
    }
}