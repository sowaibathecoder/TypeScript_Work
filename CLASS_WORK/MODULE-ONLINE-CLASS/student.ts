// 2. get all students list

import students from "./data"

export const getAllStudent = () => {
    return students;
}
const allStudents = getAllStudent();
// console.log(allStudents);

// *******************************************************

// 3. get onsite students list

export const getOnsiteStudents = () => {
    const result = students.filter((student) => student.isOnsiteAllowed === true);
    return result; 
}
const onsiteStudents = getOnsiteStudents();
// console.log(onsiteStudents);

// 5. get student data

export const getStudent = (rollNo: number) => {
    const foundUser = students.find((students) => students.rollNo === rollNo);
    return foundUser;
}

// 6. check student is onsite allowed

export const isStudentOnsite = (rollNo: number) => {
    const foundUser = students.find((students) => students.rollNo === rollNo && students.isOnsiteAllowed)

    if (foundUser) {
        return true
    } else {
        return false
    }
}