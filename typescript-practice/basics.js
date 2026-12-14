"use strict";
// 1. Variables and data types
let studentName = "Saba";
let age = 23;
let isLearning = true;
// 2. Array
let skills = ["HTML", "CSS", "JavaScript", "React"];
// 3. Object
let student = {
    name: studentName,
    age: age,
    course: "Software Engineering"
};
// 4. Function with types
function calculateTotal(a, b) {
    return a + b;
}
// 5. Union type
let userId = 101;
userId = "USER-101";
// 6. Output
console.log(student);
console.log("Skills:", skills);
console.log("Total:", calculateTotal(10, 20));
console.log("Learning TypeScript:", isLearning);
console.log("User ID:", userId);
