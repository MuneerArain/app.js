
// Chapter 1:Alerts

// alert ("Hello Visitor");

// alert ("Error! Please enter a valid password")

// alert ("Welcome to JS Land...\n Happy Coding!")

// alert ("Welcome to JS Land...")

// alert("Happy Coding")

// console.log("Hello javascript");



// chapter 2:variables for strings


// var userName ="Muneer";
// console.log("Muneer")


// var myName ="Muneer ahmad";
// console.log("Muneer ahmad")



// alert ( "PIZZA\nPIZZ\nPIZ\nPI\nP")

// var email="muneerarain115@gmail.com"
// alert (email)


// chapter3:variables for numbers

// var age = "I am 16 years old"
// alert (age)

// var time = "You have visited this site 14 times"
// alert(time)

// var birthyear = 2006;
// document.write(`My birth year is ${birthyear}`);

// var visitorName = "John Doe";
// var productTitle = "T-shirt(s)";
// var quantity = 5;

// document.write(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store");

// Chapter5:VARIABLE NAMES: LEGAL & ILLEGAL

// var name = "Muneer", age = 18, city = "Karachi";

// chapter 5 Legal Variables:

// var userName;
// var _age;
// var $price;
// var totalMarks;
// var user1;

//  5 illegal Variables:

// var 1user;        
// var var;          
// var user-name;    
// var full name;    
// var @email;   




// chapter5 :MATH EXPRESSIONS



// var num1 = 5;
// var num2 = 7;

// var sum = num1 + num2;

// document.write("The sum of " + num1 + " and " + num2 + " is " + sum);


// Declare two numbers
// let num1 = 20;
// let num2 = 6;

// // Addition
// let sum = num1 + num2;
// document.write("The sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

// // Subtraction
// let difference = num1 - num2;
// document.write("The difference of " + num1 + " and " + num2 + " is " + difference + "<br>");

// // Multiplication
// let product = num1 * num2;
// document.write("The product of " + num1 + " and " + num2 + " is " + product + "<br>");

// // Division
// let quotient = num1 / num2;
// document.write("The division of " + num1 + " by " + num2 + " is " + quotient + "<br>");

// // Modulus
// let remainder = num1 % num2;
// document.write("The remainder when " + num1 + " is divided by " + num2 + " is " + remainder + "<br>");



// a. Declare a variable
// var number;

// // b. Show value after declaration
// document.write("Value after variable declaration is: " + number + "<br>");

// // c. Initialize the variable with some number
// number = 5;

// // d. Show initial value
// document.write("Initial value: " + number + "<br>");

// // e. Increment the variable
// number++;

// // f. Show value after increment
// document.write("Value after increment is: " + number + "<br>");

// // g. Add 7 to the variable
// number = number + 7;

// // h. Show value after addition
// document.write("Value after addition is: " + number + "<br>");

// // i. Decrement the variable
// number--;

// // j. Show value after decrement
// document.write("Value after decrement is: " + number + "<br>");

// // k. Find remainder after dividing by 3
// var remainder = number % 3;

// // l. Show the remainder
// document.write("The remainder is: " + remainder);



// Store ticket price in a variable
// var ticketPrice = 600;

// // Calculate cost of 5 tickets
// var totalCost = ticketPrice * 5;

// // Display the result
// document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");



// Define the number for which the table will be shown
// var number = 4;

 
// document.write("<h2>Multiplication Table of " + number + "</h2>");

// // Generate and display the table from 1 to 10
// for (var i = 1; i <= 10; i++) {
//   document.write(number + " x " + i + " = " + (number * i) + "<br>");
// }


// a. Store Celsius temperature
// var celsiusTemp = 30;

// // b. Convert to Fahrenheit and display result
// var fahrenheitResult = (celsiusTemp * 9/5) + 32;
// document.write(celsiusTemp + "°C is " + fahrenheitResult + "°F<br>");

// // c. Store Fahrenheit temperature
// var fahrenheitTemp = 86;

// // d. Convert to Celsius and display result
// var celsiusResult = (fahrenheitTemp - 32) * 5/9;
// document.write(fahrenheitTemp + "°F is " + celsiusResult + "°C");

// a. Price of item 1
// var item1Price = 650;

// // b. Price of item 2
// var item2Price = 100;

// // c. Ordered quantity of item 1
// var item1Qty = 3;

// // d. Ordered quantity of item 2
// var item2Qty = 7;

// // e. Shipping charges
// var shippingCharges = 100;

// // Calculate total cost
// var totalCost = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;

// // Display the receipt
// document.write("<h2>Shopping Cart</h2>");
// document.write("Price of item 1 is " + item1Price + "<br>");
// document.write("Quantity of item 1 is " + item1Qty + "<br>");
// document.write("Price of item 2 is " + item2Price + "<br>");
// document.write("Quantity of item 2 is " + item2Qty + "<br>");
// document.write("Shipping Charges " + shippingCharges + "<br><br>");
// document.write("Total cost of your order is " + totalCost + " PKR");

// Store total marks and marks obtained
// var totalMarks = 500;
// var marksObtained = 410;

// // Calculate percentage
// var percentage = (marksObtained / totalMarks) * 100;

// // Display the result
// document.write("<h2>Marks Sheet</h2>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%");


// Convert total currency to Pakistani Rupees in one expression
// var totalPKR = (10 * 104.80) + (25 * 28);

// // Display the result
// document.write("<h2>Currency in PKR</h2>");
// document.write("Total Currency in PKR: " + totalPKR);


// Initialize a variable
// var number = 10;

// // Perform all calculations in a single expression
// var result = ((number + 5) * 10) / 2;

// // Display the result
// document.write("<h2>Arithmetic Result</h2>");
// document.write("Initial number: " + number + "<br>");
// document.write("Result after calculations: " + result);




// chapter6:math expressions 2

// Take a number in a variable
// var num = 10;

// document.write("<h2>Result</h2>");
// document.write("The value of num is: " + num + "<br><br>");

// // Pre-increment
// document.write("The value of ++num is: " + (++num) + "<br>");
// document.write("Now the value of num is: " + num + "<br><br>");

// // Post-increment
// document.write("The value of num++ is: " + (num++) + "<br>");
// document.write("Now the value of num is: " + num + "<br><br>");

// // Pre-decrement
// document.write("The value of --num is: " + (--num) + "<br>");
// document.write("Now the value of num is: " + num + "<br><br>");

// // Post-decrement
// document.write("The value of num-- is: " + (num--) + "<br>");
// document.write("Now the value of num is: " + num);

// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;

// // Take input from user
// var userName = prompt("Enter your name:");

// // Greet the user
// document.write("Hello, " + userName + "! Welcome to our website.");

// Take number input from the user
// var userInput = prompt("Enter a number to display its multiplication table:");

// // Convert input to number or use 5 as default if input is empty
// var number = userInput ? Number(userInput) : 5;

// // Display heading
// document.write("<h2>Multiplication Table of " + number + "</h2>");

// // Loop to display the table
// for (var i = 1; i <= 10; i++) {
//   document.write(number + " x " + i + " = " + (number * i) + "<br>");
// }


