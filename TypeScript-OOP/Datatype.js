"use strict";
let age = 10;
console.log(age);
var collegeName = "srgec";
collegeName = "GEC";
console.log(collegeName);
let obj = {
    name: "akshay",
    role: "developer"
};
obj.name = "vishnu";
console.log(obj);
let isActive = true;
console.log(isActive);
let arr = [10, 20, 30, 40];
console.log(arr);
const arr1 = [10, "hello", null];
let salary;
salary = 20;
salary = true;
console.log(salary);
let address;
address = "vuyyuru";
address = 100;
console.log(address);
let a = null;
let b = undefined;
console.log(a);
console.log(b);
let stdTypes = {
    stdName: "teja",
    fees: 20000,
    course: "Full Stack Development",
    isActive: true
};
class WhatsappReleaseVersion {
    sendMessage() {
        console.log("Sending text Msg");
    }
    voiceCall() {
        return "Voice Call";
    }
}
let v1 = new WhatsappReleaseVersion();
v1.sendMessage();
console.log(v1.voiceCall());
let emp;
