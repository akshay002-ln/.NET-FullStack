function Role(role: string){
    return function(target: Function){
        console.log("Class:", target);
        console.log("Required role", role);
    }

}

@Role("admin")
export class AdminDashboard{
    display(){
        console.log("Welcome to the Admin Dashboard");

}
}

@Role("user")
export class UserDashBoard{
    display(){
        console.log("Welcome to the User Dashboard");

}

}