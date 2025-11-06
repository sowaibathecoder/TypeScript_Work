/* TYPESCRIPT QUIZ PRACTICE */

import { isTuesday } from "date-fns";


// (1)
// function add(str1: string, str2:string): string{
//     return str2 + str1;
// }
// const myResult = add("Hello", "World");
// console.log(myResult);

// ans:      *** WorldHello ***


// (2)
// function myFunc(value: boolean){
//     const myMessage: string = !value === false ? "yes" : "No";
//     return myMessage;
// }
// const myAnswer1: string = myFunc(true);
// const myAnswer2: string = myFunc(false);
// console.log(myAnswer1);
// console.log(myAnswer2);

//  ans:       *** yes, no ***


// (3)
// const myFunc = (msg:string) => msg; // accurate code
// const myFunc1 = (msg: string) => {return msg;} // not accurate
// const myFunc2 = (msg: string) => msg // not accurate
// const myFunc3 = (msg: string) => (msg) // not accurate


// (4)
// const myFunc = () => {
//     console.log("dsd");
//     return "Hello World"
//     console.log("ddsd"); // No run
// }
// console.log(myFunc());

//  ans:    *** dsd, Hello World ***


// (5)
// const k = (5 > 3) ? "yes" : "No";
// const l = (5 < 3) ? "Yes" : (3 === 3) ? "Maybe" : "No";
// console.log(k, l);

//  ans:      *** yes Maybe ***


// (6)
// let a = 5;
// let b = 10;
//         //    5        10+ 1        5+1
// let result = (a > 0 && b++ > 5) && (a++ > 0);

// console.log(`result: ${result}, a: ${a}, b: ${b}`);

//  ans:    *** result: true, a: 6, b: 11 ***

// (7)
// 5 == '5' // true expression
// 5 ==== "5" // false expression
// 5 != '5' // false expression
// 5 !== '5' // false expression


// (8)
// let a = 10;
// let b = 5;
// let result = a % b;
// console.log(result);

//  ans:     *** 0 ***


// (9)
// let greeting: string = "Hello, world!";
// let newGreeting: string = greeting.replace("world", "TypeScript");
// console.log(newGreeting);

//  ans:      *** Hello, TypeScript! ***


// (10)
// let ourTuples: [number, boolean, string];
// ourTuples = [2024, false, "sown"];
// console.log(ourTuples);
 
//  ans:     *** [2024, false, 'sown'] ***


// (11)
// type ID = number | string;
// function printID(id: ID){
//     if (typeof id === "string"){
//         console.log(`string id: ${id}`);
//     } else {
//         console.log(`numeric id: ${id}`);
//     }
// }

// printID("Sown");
// printID(786);

//  ans:    *** string id: Sown
//              numeric id: 786 ***


// (12)
// let i = 0;
// do {
//     i++;
// }
// while(i < 0);
// console.log(i);

//  ans:  *** 1 ***


// (13)
// function firstPerson():string{
//     return "My name is Sowaiba naz";
// }
// function secondPerson():string{
//     return "My name is Sown Sheikh"
// }

// const message: string = 10 < 5 ? firstPerson() : secondPerson();
// console.log(message);

//  ans:    *** My name is Sown Sheikh ***


// (14)
// const obj = {
//     name: "Sowaiba",
//     age: 19,
//     city: "Karachi"
// };

// let result = "";
// for (const key in obj) {result += key + ""}
// console.log(result);

//  ans:    *** nameagecity ***


// (15)
// const arr = ["a", "b", "c"];
// const arr2 = [1,2,3,4,5];
// const result = arr.join("-!-");
// const result1 = arr.join("=/=");
// const result2 = arr.join("...");
// const result3 = arr2.join("::::");
// console.log(result); console.log(result1); console.log(result2);
// console.log(result3);

//  ans:    *** a-!-b-!-c
//             a=/=b=/=c
//             a...b...c
//             1::::2::::3::::4::::5 ***


// (16)
// const array = [1,2,3,4,5,6,7,8,9,10];
// const result = array.filter(num => num % 2 === 0);
// console.log(result);

//  ans:    *** [ 2, 4, 6, 8, 10 ] ***


// (17)
// let value: unknown = "TypeScript";
// let nametype: string = value as string;
// console.log(nametype);

//  ans:     *** TypeScript ***


// (18)
// let myArray: string[] = ["apple", "banana", "orange", "grape", "peach", "watermelon", "pineapple"];
// myArray.splice(2, 4, "kiwi", "apricot");
// console.log(myArray);

//  ans:   *** [ 'apple', 'banana', 'kiwi', 'apricot', 'pineapple' ] ***


// (19)
// let arr1: number[] = [5,6,7];
// console.log(arr1[1]);
// let arr2: Array <number> = [1,2,3];
// let ayy3: number[] = [];
// let arr4: number[] = new Array(2);
// let arr5: number[] = [];
// arr5.push(1234);
// console.log(arr5);

//  ans:     *** 6
//               [ 1234 ] ***


// (20)
// let new_array2: (string | number | boolean)[];
// new_array2 = [2024, "tsc", true];
// console.log(new_array2);

//  ans:      *** [ 2024, 'tsc', true ] ***


// (21)
// let result = 10 / 2 + 3 * 4 - 2 ;
// console.log(result);

//  ans:     *** 15 ***


// (22)
// function reverseStrings(str: string){
//     return str.split("").reverse().join("");
// }
// console.log(reverseStrings("Hello"));

//  ans:    *** olleH ***


// (23)
// let arr: number[] = [1, 5, 6, 7];
// function arrayOperations(arr: number[]) {
//     arr.push(2);
//     arr.shift();
//     console.log(`Modified array: ${arr}`);
// }
// arrayOperations(arr);

//  ans:     *** Modified array: 5,6,7,2 ***


// (24)
// let isAdmin: boolean = false;
// let message: string;
// if(isAdmin){
//     message = "Hello, Administrator!";
// } else {
//     message = "Hello, Sown Sheikh!"
// }
// console.log(message);

//  ans:    *** Hello, Sown Sheikh! ***


// (25)
// let obj = {
//     student_name: "Sowaiba naz",
//     student_id: 12345,
//     teacher_name: "Zia Khan",
//     teacher_id: 23456
// }
// console.log(obj.teacher_name);

//  ans:    *** Zia Khan ***


// (26)
// function myFunc(data1: string, data2: number){
//     console.log(data1 + data2);
// }
// myFunc("Sown", 2);

//  ans:    *** Sown2 *** // convert into string


// (27)
// function myFunc(data?: string){
//     return data;
// }
// const myAnswer = myFunc();
// console.log(myAnswer);

// //  ans:    *** undefined ***


// (28)
// let myNum: number = 10;
// function myFunc(myNum: number){
//     console.log(myNum);
//     myNum = 20;
//     console.log(myNum);
// }
// myFunc(5);
// console.log(myNum);

//  ans:    *** 5, 20, 10 ***


// (29)
// function myFunc(data1?: string, data2?: string){
//     if(data1){
//         return data2
//     }
//     if(data2){
//         return data1
//     }
// }
// const answer = myFunc("Hello");
// console.log(answer);

//  ans:      *** undefined ***


// (30)
// function Func(data1: number, data2: string){
//     const variable = data1 + data2;
//     return variable;
// }
// console.log(Func(10, "Hello"));

//  ans:     *** 10Hello *** // return into string


// (31)
// function Func(d: number, d1: number){
//     let myValue: number = d + d1;
//     console.log(myValue * d1);
// }
// Func(5,10);

//  ans:    *** 150 ***


// (32)
// function add(num1: number, num2?: number){
//     if(!num2){
//         return 10;
//     }
//     else{
//         return num1 + num2;
//     }
// }
// const myResult = add(5);
// const myResult2 = add(8, 4);
// console.log(myResult);
// console.log(myResult2);

//  ans:    *** 10, 12 ***


// (33)
// let isAdmin: boolean = true;
// let isLoggedIn: boolean = false;
// if(!isAdmin){
//     console.log("You have access to admin privileges.");
// } else if(!isAdmin && isLoggedIn){
//     console.log("You have access to regular user features.");
// } else{
//     console.log("You need to log in.")
// }

//  ans:    *** You need to log in. ***


// (34)
// let x = true;
// let y = false;
// let result = (x && y) || (!x && !y);
// console.log(result);

//  ans:    *** false ***


// (35)
// let num = 10;
// let str = "10";
// if(num === str){
//     console.log("Equal0");
// } else{
//     console.log("Not Equal");
// }

//  ans:    *** Not Equal *** // but show error


// (36)
// let num = 15;
// let message = num % 2 === 0 ? "Even" : "Odd";
// console.log(message);

//  ans:    *** Odd ***


// (37)
// let day = 2;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     default:
//         console.log("Invalid Day");
// }

//  ans:    *** Tuesday ***


// (38)
// const result = (undefined || 'default' );
// console.log(result);

//  ans:    *** default ***


// (39)
// let x = 10;
// x *= 2;
// console.log(x);

//  ans:   *** 20 ***


// (40)
// let a = 10;
// let b = 5;
// let result = a % b;
// console.log(result);

//  ans:    *** 0 ***


// (41)
// let myNum: number = 5;
// if(true){
//     myNum = 10;
// }
// console.log(myNum);

//  ans:    *** 10 ***


// (42)
// let myData;
// myData = "Hello World";
// myData = 1234;
// myData = true;
// console.log(myData);

// ans:    *** true ***


// (43)
// const pi: number = 3.14;
// pi = 3.14159;
// console.log(pi);

//  ans:   *** error ***