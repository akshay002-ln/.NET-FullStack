
let age: number = 10;
console.log(age);

var collegeName: string = "srgec";
collegeName = "GEC"
console.log(collegeName);


let obj = {
    name: "akshay",
    role: "developer"
}

obj.name = "vishnu"
console.log(obj)


let isActive: boolean = true;
console.log(isActive);

let arr: Array<number> = [10, 20, 30, 40]
console.log(arr);

const arr1: Array<any> = [10, "hello", null]

let salary: any;

salary = 20;
salary = true;
console.log(salary);

let address: unknown;
address = "vuyyuru";
address = 100;
console.log(address);

let a: null = null;
let b: undefined = undefined

console.log(a)
console.log(b)


let stdTypes: {
    stdName: string,
    fees: number,
    course: string,
    isActive: boolean
} = {
    stdName: "teja",
    fees: 20000,
    course: "Full Stack Development",
    isActive: true
}


interface Whatsapp{
    sendMessage():void;
    voiceCall():string;
}

class WhatsappReleaseVersion implements Whatsapp{
    sendMessage():void{
        console.log("Sending text Msg")
    }
    voiceCall():string{
        return "Voice Call"
    }
}

let v1:WhatsappReleaseVersion=new WhatsappReleaseVersion();

v1.sendMessage() 
console.log(v1.voiceCall());

type empDetails={
    empName:string,
    role:string,
    skills:string[],
    address:{city:string, zipcode:number},
    salary:number
}

let emp:empDetails;

interface PersonalDetails{
    name:string,
    email:string
}
interface officeDetails{
    companyName:string,
    address:string
}

let employeeDetails:PersonalDetails&officeDetails
employeeDetails={
    name:"vishnu",
    companyName:"HCL Tech",
    email: "vishnu@gmail.com",
    address: "vijayawada    "
}