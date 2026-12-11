function validate(target: any, propertyKey: string): void {
	let value: any;

	Object.defineProperty(target, propertyKey, {
		configurable: false,
		enumerable: false,
		get: function () {
            console.log(value)
			return value;
		},
		set: function (newValue: any) {
			if (propertyKey === "username" ) {
			if (newValue.trim() === "") {
				throw new Error("Username cannot be empty");
			}
        }
        else if (propertyKey === "password"){
            if (newValue.trim() === ""){
               throw new Error("Password cannot be empty"); 

            }
        }
		}
	})
}

export class User {
	@validate
	username: string = "user@hn"
	@validate
	password: string = "ghjkl";
	login(){
        console.log("Login Successful");
    }
}