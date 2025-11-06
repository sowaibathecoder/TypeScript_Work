"use strict";
// 2. get all students list
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStudentOnsite = exports.getStudent = exports.getOnsiteStudents = exports.getAllStudent = void 0;
var data_1 = require("./data");
var getAllStudent = function () {
    return data_1.default;
};
exports.getAllStudent = getAllStudent;
var allStudents = (0, exports.getAllStudent)();
// console.log(allStudents);
// *******************************************************
// 3. get onsite students list
var getOnsiteStudents = function () {
    var result = data_1.default.filter(function (student) { return student.isOnsiteAllowed === true; });
    return result;
};
exports.getOnsiteStudents = getOnsiteStudents;
var onsiteStudents = (0, exports.getOnsiteStudents)();
// console.log(onsiteStudents);
var getStudent = function (rollNo) {
    var foundUser = data_1.default.find(function (students) { return students.rollNo === rollNo; });
    return foundUser;
};
exports.getStudent = getStudent;
var isStudentOnsite = function (rollNo) {
    var foundUser = data_1.default.find(function (students) { return students.rollNo === rollNo && students.isOnsiteAllowed; });
    if (foundUser) {
        return true;
    }
    else {
        return false;
    }
};
exports.isStudentOnsite = isStudentOnsite;
