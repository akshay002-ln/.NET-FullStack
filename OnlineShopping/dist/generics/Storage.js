"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        return this.items[index];
    }
    getAllItems() {
        return this.items;
    }
}
exports.Storage = Storage;
//# sourceMappingURL=Storage.js.map