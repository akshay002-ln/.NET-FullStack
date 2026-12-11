function university(target:Function){
    console.log("university decorator executed");
    console.log("college Name :", target);
}

@university
export class College{
    name:string;
    constructor(name: string){
        this.name=name;
        console.log("College Object is created")
    }
}