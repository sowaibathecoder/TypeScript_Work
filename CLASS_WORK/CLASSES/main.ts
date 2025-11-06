//   //    HOME WORK       

// /* *****CLASSES***** */

// // BASE CLASS

// class Person {
//     name: string;
//     age: number;
//     country: string;
//     email?: string;

//     constructor (name: string, age: number, country: string){
//         this.name = name;
//         this.age = age;
//         this.country = country;    
//     }
// }

// // DERIVED CLASS
// // 1. STUDENTS

// class Students extends Person{
//     hobbies: string[];

//     constructor (name: string, age: number, country: string, hobbies: string[]) {
//         super(name, age, country);
//         this.hobbies = hobbies;
//     }
// }

// let stu1: Students = new Students("Alex", 13, "Finland", ["Playing football", "Painting"]);
// console.log(stu1);

// let stu2: Students = new Students("Sown", 19, "America", ["Playing Sudoku Puzzle", "Playing Chess", "Do Coding"]);
// console.log(stu2);


// // 2. EMPLOYEES

// class Employees extends Person {
//     email: string;

//     constructor (name: string, age: number, country: string, email: string) {
//         super(name, age, country);
//         this.email = email;
//     }
// }

// let emp1: Employees = new Employees("Tom", 25, "Austrailia", "tomofficial@gmail.com");
// console.log(emp1);

// let emp2: Employees = new Employees("Aney", 30, "Dubai", "aney.business@gmail.com");
// console.log(emp2);



// class Car {
//     name: string = "Civic";
//     make: string = "Honda";
//     year: number = 2024;
// }
// let myCar: Car = new Car();
// console.log(myCar);

// class Person1 {
//     name: string;
//     age: number;
//     hobbies: string[];

//     constructor (name: string, age: number, hobbies: string[]) {
//         this.name = name;
//         this.age = age;
//         this.hobbies = hobbies;
//     }

//     getDetails (favfood: string):string {
//         return `My name is ${this.name}, my age is ${this.age}, my favourite hobbies is ${this.hobbies} and I like the ${favfood}`
//     }
// }

// let per = new Person1("Sown", 19, ["Playing Chess", "Do Coding"]);
// console.log(per.getDetails("Speghatti"));