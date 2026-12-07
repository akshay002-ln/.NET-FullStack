let stdDetails = {
    name: "John",
    fees: 5000,
    isActive: true,
    skills: ["JavaScript", "React", "NodeJS", "UI/UX design", "API development"],
    address: {
        city: "Vuyyuru",
        zipCode: 521165,
        state: "Andhra Pradesh"
    },
    phoneNo: null,
    actions:function(){
        console.log("playing games");
    }
}

console.log(stdDetails);
Object.freeze(stdDetails);

console.log(Object.isFrozen(stdDetails));



console.log(stdDetails.name);
console.log(stdDetails.skills[3]);
console.log(stdDetails.address.city);
stdDetails.actions();

stdDetails.skills.name = "Angular";
stdDetails.skills.push("Python");

stdDetails.branch = "CSE";
console.log(stdDetails.branch);