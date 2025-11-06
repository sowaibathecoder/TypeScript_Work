import {getAllStudent, getOnsiteStudents, getStudent, isStudentOnsite} from "./student";

const allStudentsData = getAllStudent();
// console.log("All Students", allStudentsData);

const onsiteStudentsData = getOnsiteStudents();
// console.log("Onsite Students:", onsiteStudentsData); 

const oneStudent = getStudent(228372);
// console.log("Your Result:", oneStudent);

const result = isStudentOnsite(490877);
console.log("Your Result:",  result);

