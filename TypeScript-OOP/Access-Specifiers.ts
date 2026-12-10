class College {
    private name?: string;
    private location?: string;
    private static c2?: College;
    private static count: number = 0;
    private constructor(name: string, location: string) {
        this.name = name;
        this.location = location;
    }

    public static CreateObject(name: string, loc: string): College | undefined {
        if (this.count <= 1) {
            this.c2 = new College(name, loc);
            this.count++;
            return this.c2;
        } else {
            console.log("failed to create object limit reached")
            return undefined;
        }
    }
}
let obj1 = College.CreateObject("Vuyyuru", "Guntur");
console.log(obj1)   