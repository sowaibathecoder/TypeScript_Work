/*  *****GRADING SYSTEM*****  */

let percentage: number = 84.65;

if(percentage >= 90 && percentage < 100){
    console.log("A+ Grade");
}
else if(percentage >= 80 && percentage <= 89.99){
    console.log("A Grade");
}
else if(percentage >= 70 && percentage <= 79.99){
    console.log("B Grade");
}
else if(percentage >= 60 && percentage <= 69.99){
    console.log("C Grade");
}
else if(percentage >= 50 && percentage <= 59.99){
    console.log("D Grade");
}
else {
    console.log("fail");
} 