// Task 1
// Write a JavaScript code to reverse the array colors without using the reverse method.

const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
const revColors = [];
for(const color of colors){
  revColors.unshift(color);
}
console.log(revColors);
// Output: ['orange', 'yellow', 'green', 'blue', 'red']



// Task 2
// Write a JavaScript code to get the even numbers from an array using any looping technique.

const numbers = [12, 98, 5, 41, 23, 78, 46];
const evenNumbers = [];
for(let i=0 ; i<numbers.length ; i++){
  if(numbers[i]%2===0){
    // console.log(numbers[i]);
    evenNumbers.push(numbers[i]);
  } 
}
console.log(evenNumbers);
// Output: [12, 98, 76, 46]


// Task 3
// Use a for...of loop to concatenate all the elements of an array into a single string.


let single = ""; 
var numbers = ['Tom', 'Tim', 'Tin', 'Tik'];
for(const num of numbers){
  single += num;
}
console.log(single);
// output:'TomTimTinTik'


// Task 4 (Hard)
// Reverse the words of a sentence. Only the position of the word will be reversed. check out the output

const statement = 'I am a hard working person';
const reversed = statement.split(" ").reverse().join(" ")
console.log(reversed);
// Output: 'person working hard a am I'



// Task 5

// Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.
// input: [1, 2, 3];

let value = [1, 2, 3];
let change = [...value];
change[0] = 99;
console.log(value);
console.log(change);

// Expected Output:
// Original: [1, 2, 3] Copy: [99, 2, 3]
  

// Task 6
// Given an array of student objects, print each student’s name and marks.
// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]

const students = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
];
for(const student of students){
  const output = `${student.name} scored ${student.marks}`
  console.log(output);
}
// output: John scored 85
// Alice scored 90


// Task 7
// Given a 2D array, update the value at second row first item to 99 and print the updated array.
input:
// [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]

let array = [
  [1, 2],
  [3, 4],
  [5, 6]
];
array[1][0] = 99;
console.log(array);
// Expected Array:
// [
//   [1, 2],
//   [99, 4],
//   [5, 6]
// ]
