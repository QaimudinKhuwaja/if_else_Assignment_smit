// Question 1

let num = -5;
if (num > 0) {
  console.log("Positive number");
} else if (num < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}

// Question 2

let marks = 45;
if (marks >= 50) {
  console.log("Student Pass ho gaya!");
} else {
  console.log("Student Fail ho gaya.");
}

// Question 3

let number = 7;
if (number % 2 === 0) {
  console.log("Even number hai");
} else {
  console.log("Odd number hai");
}

// Question 4

let a = 10, b = 25, c = 18;
if (a > b && a > c) {
  console.log("Sabse bara: " + a);
} else if (b > c) {
  console.log("Sabse bara: " + b);
} else {
  console.log("Sabse bara: " + c);
}

// Question 5

let age = 20;
if (age >= 18) {
  console.log("Aap vote de sakte hain.");
} else {
  console.log("Aap vote dene ke liye chote hain.");
}

// Question 6

let score = 72;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 50) {
  console.log("Grade: D");
} else {
  console.log("Grade: Fail");
}

// Question 7

let n = 15;
if (n >= 10 && n <= 20) {
  console.log("Number 10 aur 20 ke beech hai");
} else {
  console.log("Number range mein nahi hai");
}

// Question 8

let name = "";
if (name === "") {
  console.log("Name empty hai, kuch likho!");
} else {
  console.log("Hello, " + name + "!");
}