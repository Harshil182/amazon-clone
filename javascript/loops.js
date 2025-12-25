// loops example

for (let i = 0; i <= 5; i++) {
  console.log(i);
}

for (let j = 1; j <= 10; j += 3) {
  console.log(j);
}

// print odd numbers

for (k = 1; k <= 100; k++) {
  if (k % 2 != 0) {
    console.log(+k + "this is odd number");
  }
}
// infinite loops

// for (let a = 1; ; a++) {
//   console.log(a);
// }

// multiplication table of 5

for (b = 0; b <= 50; b += 5) {
  console.log(b);
}

// multiplication table for any number

// let c = prompt("enter your number ");
// c = parseInt(c);
// for (let d = c; d <= c * 10; d = d + c) {
//   console.log(d);
// }

// nested loops

for (let h = 1; h <= 5; h++) {
  console.log(`outer loop ${h}`);
  for (let g = 1; g <= 5; g++) {
    console.log(g);
  }
}

// while loop
let x = 1;

while (x <= 5) {
  console.log(x);
  x++;
}

// favorite movie game

// let favmov = "pushpa";
// let guess = prompt("guess the movie ");

// while (guess != favmov && guess != "quit") {
//   guess = prompt("wrong guess please try again !! ");
// }
// if (favmov == guess) {
//   console.log("yes you are right");
// }

// break keyword
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break; // loop yahin ruk jayega
  }
  console.log(i);
}

// continue statement
let p = 1;
while (p <= 5) {
  if (p === 3) {
    p++; // increment before continue
    continue;
  }
  console.log(p);
  p++;
}

// loops with array
let fruits = ["mango", "apple", "banana", "litchi", "orange"];
fruits.push("pineapple");
for (let s = 0; s < fruits.length; s++) {
  console.log(s, fruits[s]);
}

// loops with nested array

let heros = [
  ["spiderman", "hulk", "batman"],
  ["thor", "batman", "superman"],
];
for (let v = 0; v < heros.length; v++) {
  console.log(`list #${v}`);
  for (let u = 0; u < heros[v].length; u++) {
    console.log(heros[v][u]);
  }
}

let w = [1, 2, 3, 4, 5, 6, 2, 3];
let num = 0;
while (num < w.length) {
  if (w[num] === 2) {
    num++; // increment before continue
    continue;
  }
  console.log(w[num]);
  num++;
}

// write a number of digit program

// let numb = prompt("enter the number");
// let count = 0;

// while (numb > 0) {
//   numb = parseInt(numb / 10); // divide by 10 to remove last digit
//   count++;
// }

// console.log("Count =", count);

// sum of digit

// let numberss = prompt("Enter the number:");
// let sum = 0;

// numberss = parseInt(numberss); // string → number

// while (numberss > 0) {
//   let digit = numberss % 10; // last digit nikal lo
//   sum = sum + digit; // sum me add karo
//   numberss = (numberss - digit) / 10; // last digit hata do
// }

// console.log("Sum =", sum);

// print factorial numbers

// let nu = prompt("enter the number ");
// let fact = 1;
// let l = 1;

// while (l <= nu) {
//   fact = fact * l;
//   l++;
// }
// console.log("factorial of", nu, "is", fact);

// largest number of an array

let arr1 = [2, 4, 2, 5, 2, 6, 8, 5, 9];
let large = 0;

for (let i = 0; i < arr1.length; i++) {
  if (arr1[i] > large) {
    large = arr1[i];
  }
}
console.log(large);
