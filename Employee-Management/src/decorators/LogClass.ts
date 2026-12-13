export function LogClass(target: Function) {
    console.log("LogClass decorator executed");
    console.log("Class Name:", target.name);
}