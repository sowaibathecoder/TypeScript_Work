/*

        ***********COMMANDS**********

1. Typescript ka version check karnay k liye: tsc -v   version 5.3.3
2. Javascript ka version check karnay k liye: node -v   version 20.11.0
3. Typescript install karnay ki command: npm install -g typescript
4. tsconfig.json create karnay k liye command: tsc --init
5. package.json ki create karnay k liye command: npm init -y
6. node.js main khud hi code change ho jaye to watch ki command chalatay hein: tsc -w
7. terminal ka error thek karnay k liye: Set-ExecutionPolicy RemoteSigned - Scope CurrentUser
8. file ko compile karnay k liye: tsc main.ts  note: jab tsconfig ki file create nahi hwi ho to
9. code ko run karnay k liye command: node main.js
10. jab tsconfig ki file create hwi ho to file ko compile karnay k liye just: tsc
11. dono ko mila kar likhnay k liye: tsc & node main.js 

*/

// console.log is a built in function of javascript.

console.log("Sowaiba naz")

let name1: string = "Sowaiba naz"
console.log(name1);

const name2: string = "GIAIC";
console.log(name2);

name1 = "sowaiba sheikh";
console.log(name1);

let myData: object = {
    name: "Sowaiba naz",
    age: 19
}
console.log(myData);