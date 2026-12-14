// 1. Variables and data types
let studentName: string = "Saba";
let age: number = 23;
let isLearning: boolean = true;

// 2. Array
let skills: string[] = ["HTML", "CSS", "JavaScript", "React"];

// 3. Object
let student: {
    name: string;
    age: number;
    course: string;
} = {
    name: studentName,
    age: age,
    course: "Software Engineering"
};

// 4. Function with types
function calculateTotal(a: number, b: number): number {
    return a + b;
}

// 5. Union type
let userId: number | string = 101;
userId = "USER-101";

// 6. Output
console.log(student);
console.log("Skills:", skills);
console.log("Total:", calculateTotal(10, 20));
console.log("Learning TypeScript:", isLearning);
console.log("User ID:", userId);