//  ****step00_helloworld****
// let message = "HELLO WORLD"; // This is infering types
// console.log(message);


// ****step00a_json-objects****
/* JSON stands for Javascript Object Notation.  
   JSON is a text based data format that is used to store and transfer data.
*/


// ****step00b_syntax_error****
/* syntax error are like missing a semicolon, in reserved using incorrect keyword or having mismatched
   parenthesis are common causes of syntax errors. */
// (1)
// lett message = "HELLO WORLD"; // It's showing syntax error. 
// console.log(message);
// (2)
//  let x = 10;
//  if (x > 5 { //  closing parenthesis required
//     console.log("x is greater than 5");
//  }
// (3)
// let message = "Sowaiba naz";
// console.loger(message);


// ****step00c_type_error****
// (1)
// let number = 10;
// console.log(number.toUpperCase());
// (2)
// function square(number){
//     return number * number;
// }
// let result = square(10) // mistakenly passed string
// console.log(result);
// (3)
// function square(number: number){
//     return number * number;
// }
// let result = square("10");
// console.log(result);


// ****step00d_assignability_error****
// let message = "Hello World";
// message = 15;  // wrong type assign error
// console.log(message);


// ****step01_strong_typing****
// strongly typed syntax
// let a: string = "Sowaiba Naz Sheikh";
// a = "SOWN SHEIKH";
// let b: number = 19;
// let c: boolean = true
// console.log(a);
// console.log(a.length);

// type inference
// let d = "We will go to USA, Inshallah";
// let f = 34.87;
// f = 10;
// let e = true;
// e = false;
// console.log(d);


// ****step02_const_let****
//(1)
// const is blocked scope variable. use const when variable values don't change
// let a = "SOWN SHEIKH";
// const num: number = 38 | 43;
// const bool: boolean = true;
// (2)
// // let is a blocked scope varible 
// if (true) {
//     let x = 4;
// }
// else{
//     let x = "string"
// }
// console.log("let " + x);


// ****step03a_modules****
// import a from "./first";
// import {b, c as d} from "./second";

// console.log(a + b + d);


// ****step03b_native_ECMAScipt_module****
// import a from "./first.js";
// import {s, g} from "./second.js";

// console.log(a + s + g);


// ****step03c_import_inquirer_ECMAScript_module****

// import {input} from '@inquirer/prompts';
// let answers = await input(
//     {
//         name: "age",
//         type: "number",
//         message: "Enter your Age:"
//     }
// );
// console.log("Inshallah, in " + (60 - answers.age) + "years you will be 60 years old.");


// ****step003d_chalk****


// ****step04_unions_literals****
//(1)
// let myName: string | null;
// myName = null;
// console.log(myName); // output null
// myName = "SOWN Sheikh";
// console.log(myName);
// (2)
// myName = undefined; // Error
// myName = 20; // Error
//(3)
// let myAge: string | number;
// myAge = 19; // Narrowing
// console.log(myAge);
// //console.log(myAge.toLowerCase()); //Error
// myAge = "Don't Know"; // Narrowing
// console.log(myAge);
// console.log(myAge.toString());
// (4)
// let newAge = Math.random() > 0.6 ? "sown" : 20;
// console.log(newAge);
//newAge.toLowerCase(); // error
//(5)
// let age: number | "died" | "unknown";
// age = 90;
// age = "died";
// age = "unknown"
// age = "pata nahi" // error
//(6)
// let sown: "sown";
// sown = "sown";
// sown = "sheikh"; //error
// (7)
// let yourName = Math.random() > 0.6 ? "sowaiba naz": "undefined";
// console.log(yourName);
// if (yourName) {
//     yourName.toUpperCase();
//     console.log(yourName);
// } // output undefined
//yourName.toUpperCase(); // error
// yourName?.toUpperCase();
// we can also define a type alise
// (8)
// type RawData = boolean | number | string | null | undefined;
// let data : RawData;
// type ID = string | number;
// type IdMaybe = ID | undefined | null;


// ****step05a_objects****
// (1)
// let student = {
//     name: "Sowaiba naz",
//     nickname: "SOWN"
// }
// console.log(student.name);
// console.log(student["nickname"]);
// console.log(student);
// (2)
// let stu : {
//     name: string;
//     age: number;
// }
// stu = {
//     name: "hihi",
//     age: 667
// }
// console.log(stu);
// console.log(stu["name"]);
// console.log(stu.age);


// ****step05b_object_alised****
//(1) anonymous
// let teacer : {
//     name: string,
//     exp: number
// } = {
//     name: "Sir Ali",
//     exp: 10
// }
//(2) Aliased Object Type
// type Student = {
//     name: string;
//     age?: number;
// }
// let student: Student = {
//     name: "Sown",
//     age: 19,
// }
// console.log(student);
//(3) Interfaces
// interface Student1 {
//     name: string;
//     age?: number;
// }
// let student1: Student1 = {
//     name: "dsd",
// }
// console.log(student1.name);
// console.log(student1["name"]);


