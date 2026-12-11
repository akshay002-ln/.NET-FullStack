export abstract class User {
    public userId: number;
    protected name: string;
    private email: string;

    constructor(userId: number, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    public login(): void {
        console.log(`${this.name} (${this.email}) logged in`);
    }

    public getEmail(): string {
        return this.email;
    }

    public abstract displayRole(): void;
}