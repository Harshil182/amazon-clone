let fruits = ["apple", "banana", "cherry"];
fruits[0] = "watermelon";
fruits[10] = "papaya";
// #add to end
fruits.push("lichi");
// delete to end
// fruits.pop();
// add to start
fruits.unshift("pineapple");
// delete to start
// fruits.shift("apple");
console.log(fruits);

// practice question

let months = ["january", "july", "march", "august"];
let days = ["mon", "tue", "web", "thu"];

console.log(months);
months.shift();
months.shift();
months.unshift("june");
months.unshift("july");
console.log(months);
//indexof methos in array
console.log(
  months.indexOf("july"),
  months.indexOf("march"),
  months.indexOf("August") //because "A"
);
//include method in array
console.log(
  months.includes("july"),
  months.includes("march"),
  months.includes("August") //because "A"
);
// concat methods in array

console.log(months.concat(days)); // merge 2 array

//reverse method in array

console.log(months.reverse()); //reverse array
console.log(days.reverse());

// slice method in array

console.log(months.slice());
console.log(months.slice(2));
console.log(months.slice(2, 3));
console.log(months.slice(-2));

//splice method in array
let colours = ["white", "black", "red", "yellow", "green", "blue", "orange"];

console.log(colours.splice(5));
console.log(colours);
console.log(colours.splice(0, 1));
console.log(colours);
console.log(colours.splice(0, 1, "violet"));
console.log(colours);

// sort method in Array
console.log(days.sort()); //alphabatic

let squares = [25, 4, 16, 9, 49, 81, 64];
console.log(squares.sort());

// practice question
//  question 1
let arr1 = ["january", "july", "march", "august"];

console.log(arr1.splice(0, 2, "july", "june"));
console.log(arr1);

// question 2

let language = [
  "c",
  "c++",
  "html",
  "javascript",
  "python",
  "java",
  "c#",
  "sql",
];
console.log(language.indexOf("javascript"));
console.log(language.reverse());
console.log(language.indexOf("javascript"));

// constant variable in array

const arr = [1, 2, 3, 4];
console.log(arr);
// console.log(arr.push(5);    because array is constant so no change

// nested array

let nums = [
  [2, 4],
  [3, 5],
  [6, 8],
  [7, 9],
];
console.log(nums);
console.log(nums[0][0]);
console.log(nums[0][1]);
console.log(nums[1][0]);
console.log(nums[1][1]);
console.log(nums[2][0]);
console.log(nums[2][1]);

// practice question

let game = [
  ["X", "null", "O"],
  ["null", "X", "null"],
  ["O", "null", "X"],
];
console.log(game);
