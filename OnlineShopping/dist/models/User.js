"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    login() {
        console.log(`${this.name} (${this.email}) logged in`);
    }
    getEmail() {
        return this.email;
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map