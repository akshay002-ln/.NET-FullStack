export class Storage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public getItem(index: number): T | undefined {
        return this.items[index];
    }

    public getAllItems(): T[] {
        return this.items;
    }
}