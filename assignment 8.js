// Question 1
const fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
console.log("After push:", fruits);

fruits.pop();
console.log("After pop:", fruits);

// Question 2
const numbers = [10, 20, 30, 40, 50];

const doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

const filtered = numbers.filter(num => num > 25);
console.log("Filtered:", filtered);

// Question 3
const student = {
  name: "Rahim",
  age: 22
};

console.log("Keys:", Object.keys(student));
console.log("Has age?", student.hasOwnProperty("age"));

// Question 4
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];
console.log("Merged:", merged);

// Question 5
function sum(...nums) {
  return nums.reduce((total, num) => total + num, 0);
}

console.log("Sum:", sum(10, 20, 30));

// Question 6
console.log(a);
var a = 10;
