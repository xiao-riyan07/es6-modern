// ================================
// STEP 2: VAR → LET / CONST
// ================================

console.log("=== VARIABLES ===");

// const (tidak berubah)
const appName = "ES6 App";

// let (bisa berubah)
let counter = 0;
counter += 1;

console.log(`Counter: ${counter}`);

// ================================
// STEP 3: ARROW FUNCTIONS
// ================================

// ES5:
// function multiply(a, b) {
//   return a * b;
// }

// ES6:
const multiply = (a, b) => a * b;

console.log(`Multiply: ${multiply(2, 3)}`);

// ================================
// STEP 4: TEMPLATE LITERALS
// ================================

const name = "Riyan";
const age = 21;

// OLD:
// "Hello " + name + ", age " + age

// NEW:
const greeting = `Hello ${name}, age ${age}`;
console.log(greeting);

// ================================
// STEP 5: DESTRUCTURING
// ================================

const user = {
  username: "riyan123",
  email: "riyan@mail.com",
};

// destructuring object
const { username, email } = user;

console.log(`Username: ${username}, Email: ${email}`);

// ================================
// STEP 5: SPREAD OPERATOR
// ================================

// array
const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4, 5];

console.log("Spread Array:", newNumbers);

// object
const newUser = { ...user, role: "student" };

console.log("Spread Object:", newUser);

// ================================
// STEP 5: DEFAULT PARAMETERS
// ================================

const sayHello = (userName = "Guest") => {
  return `Hello, ${userName}`;
};

console.log(sayHello());
console.log(sayHello("Riyan"));

// ================================
// FINAL CHECK
// ================================

console.log("=== ALL FEATURES WORKING ===");
