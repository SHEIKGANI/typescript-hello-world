// const greeting: string = "Hello, GeeksforGeeks!";
// console.log(greeting);

// let count = 5;
// if (count > 0) {
//   let message = "Count is positive";
//   console.log(message); 
// }


// typeAnnotation
let username :string ="sheik";
let age: number=23;
let isActive:boolean=true;

function greetUser(name:string,age:number): string {
    return `hello,${name}! You are ${age} Years Old`;
}

let greeting =greetUser(username,age);
console.log(greeting);
