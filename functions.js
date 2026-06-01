
// This function takes a number and adds all numbers from 0 to that number
// Example: sum(5) will calculate 0+1+2+3+4+5 = 15

function sum(parameter) {
  // First, we need to check if the parameter is actually a number
  // We use typeof to check the type of the parameter
  // We also check if it's an integer by checking if the number equals itself when we remove the decimal part
  if (typeof parameter !== 'number' || parameter !== Math.floor(parameter)) {
    return "The value passed is not a number";
  }
  
  // Create a variable to store our total sum
  let total = 0;
  
  // Loop from 0 to the parameter and add each number to our total
  for (let i = 0; i <= parameter; i++) {
    total = total + i;
  }
  
  // Return the final total
  return total;
}

// Test the sum function
console.log("=== TESTING SUM FUNCTION ===");
console.log(sum(5));          // Expected: 15 (0+1+2+3+4+5)
console.log(sum(10));         // Expected: 55
console.log(sum("hello"));    // Expected: "The value passed is not a number"
console.log(sum(5.5));        // Expected: "The value passed is not a number"


// This function calculates the factorial of a number
// Factorial means multiply the number by every number below it
// Example: factorial(4) = 4 * 3 * 2 * 1 = 24

function factorial(number) {
  // Create a variable to store our result, starting at 1
  let result = 1;
  
  // Loop from the number down to 1
  for (let i = number; i > 0; i--) {
    // Multiply the result by each number
    result = result * i;
  }
  
  // Print and return the result
  console.log("Factorial of " + number + " = " + result);
  return result;
}

// Test the factorial function
console.log("\n=== TESTING FACTORIAL FUNCTION ===");
factorial(4);   // Expected: 4*3*2*1 = 24
factorial(5);   // Expected: 5*4*3*2*1 = 120
factorial(3);   // Expected: 3*2*1 = 6


// This function does different math operations based on how many arguments it receives
// 2 arguments: subtract first from second
// 3 arguments: add all 3 numbers together
// 4 arguments: (arg1 + arg2) / (arg3 + arg4)

function funkyMath(arg1, arg2, arg3, arg4) {
  // We use the arguments object to check how many arguments were passed
  // arguments.length tells us the number of arguments
  
  if (arguments.length === 2) {
    // If 2 arguments: subtract first from second (arg2 - arg1)
    return arg2 - arg1;
  } 
  else if (arguments.length === 3) {
    // If 3 arguments: add all 3 numbers together
    return arg1 + arg2 + arg3;
  } 
  else if (arguments.length === 4) {
    // If 4 arguments: add first two, add last two, then divide
    let sum1 = arg1 + arg2;  // 8 + 2 = 10
    let sum2 = arg3 + arg4;  // 3 + 5 = 8
    return sum1 / sum2;       // 10 / 8 = 1.25
  }
}

// Test the funkyMath function
console.log("\n=== TESTING FUNKY MATH FUNCTION ===");
console.log(funkyMath(5, 10));           // Expected: 10 - 5 = 5 (2 arguments)
console.log(funkyMath(2, 3, 4));         // Expected: 2 + 3 + 4 = 9 (3 arguments)
console.log(funkyMath(8, 2, 3, 5));      // Expected: (8+2) / (3+5) = 10/8 = 1.25 (4 arguments)


// This task removes all odd numbers from an array and puts them in a new array
// Then we sort them from smallest to biggest

// Create the original array
let originalArray = [1, 2, 33, 45, 6, 44];
console.log("\n=== REMOVING ODD NUMBERS FROM ARRAY ===");
console.log("Original array: " + originalArray);

// Create a new empty array to store the odd numbers
let oddNumbers = [];

// Loop through the original array
for (let i = 0; i < originalArray.length; i++) {
  // Check if the current number is odd
  // A number is odd if we divide it by 2 and it has a remainder (using % operator)
  if (originalArray[i] % 2 !== 0) {
    // This is an odd number, so add it to our oddNumbers array
    oddNumbers.push(originalArray[i]);
  }
}

// Now we sort the odd numbers from smallest to biggest
// sort() without a function sorts as strings, so we need to add a function to sort numbers correctly
oddNumbers.sort(function(a, b) {
  return a - b;  // This sorts in ascending order (smallest to biggest)
});

console.log("Odd numbers found: " + oddNumbers);



// Create an object with properties about yourself

let me = {
  firstName: "Siwaphiwe",
  lastName: "Siboto",
  age: 25,
  favouriteColour: "Red",
  dreamCar: "Porsche 911"
};

console.log("\n=== OBJECT 'ME' CREATED ===");
console.log(me);



// Add the 'favourite food' property to the me object

me.favouriteFood = "Ribs";

console.log("\n=== ADDED 'FAVOURITE FOOD' PROPERTY ===");
console.log(me);


// Use the delete keyword to remove the age property

delete me.age;

console.log("\n=== DELETED 'AGE' PROPERTY ===");
console.log(me);
