export declare abstract class User {
    userId: number;
    protected name: string;
    private email;
    constructor(userId: number, name: string, email: string);
    login(): void;
    getEmail(): string;
    abstract displayRole(): void;
}
//# sourceMappingURL=User.d.ts.map