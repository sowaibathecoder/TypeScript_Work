//   //    HOME WORK       
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// /* *****CLASSES***** */
// // BASE CLASS
var Person = /** @class */ (function () {
    function Person(name, age, country) {
        this.name = name;
        this.age = age;
        this.country = country;
    }
    Person.prototype.perDetails = function (favwork) {
        return "My name is ".concat(this.name, ", I'm ").concat(this.age, " years old, I relates ").concat(this.country, " and my favourite work is ").concat(favwork);
    };
    return Person;
}());
// DERIVED CLASS
// 1. STUDENTS
var Students = /** @class */ (function (_super) {
    __extends(Students, _super);
    function Students(name, age, country, hobbies) {
        var _this = _super.call(this, name, age, country) || this;
        _this.hobbies = hobbies;
        return _this;
    }
    Students.prototype.perDetails = function (favwork) {
        return "I'm a Student.";
    };
    return Students;
}(Person));
var stu1 = new Students("Alex", 13, "Finland", ["Playing football", "Painting"]);
console.log(stu1.perDetails("Do Coding"));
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
