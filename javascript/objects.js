// const student = {
//   name: "harshil",
//   age: 20,
//   marks: 92,
//   city: "anand",
// };

const item = {
  price: 10000,
  discount: 50,
  colour: ["red", "black"],
};
const post = {
  username: "@harshil_05031",
  content: "comedy",
  likes: "200k",
  reposts: 500,
  tags: ["#comedy", "#funny", "#funyvideos"],
};

const obj = {
  1: "a",
  2: "b",
  true: "c",
  null: "d",
};

const student = {
  name: "harshil",
  marks: 92,
  city: "anand",
  age: 20,
};

// add update value
student.city = "mumbai";
student.gender = "male";
student.marks = "a";

// delete the value in objects
delete student.age;

// nested objects

const classinfo = {
  harshil: {
    marks: 98,
    city: "anand",
  },
  shivam: {
    marks: 69,
    city: "morbi",
  },
  rudra: {
    marks: 89,
    city: "amreli",
  },
};
//  in nested objectas update valuee and add new propertys
classinfo.harshil.grade = "A";

// array of objects means : ek aisa array jisme multiple objects hoo

const obj1 = [
  {
    name: "harshil",
    marks: 98,
    city: "anand",
  },
  {
    name: "shivam",
    marks: 69,
    city: "morbi",
  },
  {
    name: "rudra",
    marks: 89,
    city: "amreli",
  },
];
//  update and add

obj1[0].age = 20;
obj1[1].age = 19;
obj1[2].age = 21;
obj1[0].marks = 91;

// math objects
// let n = 2;
let m = 3;

console.log(Math.pow(m, m));
console.log(Math.PI);

// random objects

// let random = Math.floor(Math.random() * 10) + 1;
// console.log(random);

// genrate random number between 1 to 100

let rand = Math.floor(Math.random() * 100) + 1;
console.log(rand);

//  genrate number between 20 to 30
let n = Math.floor(Math.random() * 10) + 20;
console.log(n);

//  guassing game
//   user enters a mav number & then tries to guess the random genrated number between 1 to max

let user = prompt("Enter the maximum number:");
let random = Math.floor(Math.random() * user) + 1;

let guess = prompt("Guess the number:");

while (true) {  
  if (guess === "quit") {
    console.log("You quit the game!");
    break;
  }

  guess = Number(guess); // convert input to number

  if (guess === random) {
    console.log("🎉 Congrats! You guessed it right!");
    break;
  } else if (guess > random) {
    guess = prompt("Too large! Try again or type 'quit' to exit:");
  } else if (guess < random) {
    guess = prompt("Too small! Try again or type 'quit' to exit:");
  }
}
