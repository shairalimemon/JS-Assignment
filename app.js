// // Task 1
// var name = prompt("Welcome to Js Learning Course! Please enter your name:");
// alert("Hello, Welcome to Js learnings  " + name + "!");

// //task 2
// alert("Error! Please enter a valid password.");

// //task 3
// alert("Welcome to Js Land! \n Happy Coding!");

// // task 4
// alert("Welcome to Js Land...");
// alert("Happy Coding! \n Prevent this page from creating additional dialogs.");

// //  task 5
// var message = ("Hello... I can run Js through my web browser's console");
// console.log(message);

// // task 6
// alert("Welcome to Official website of Js");

//chapter 2

// // task 1
// var username;

// //task 2
// var myName = "Shair Ali Memon";

// // task 3
// var message = ("Hello World");
// alert(message);

//  task 4
//  var userName = "Shair Ali Memon";
//   var age = "20 years old";
//   var course = "Web and Mobile Application Development";
//   alert(userName);
//   alert(age);
//   alert(course);

//  task 5
// var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
//  alert(pizza);

//  task 6
//  var email = "  My email address is " + "shairalimemon@gmail.com";
//  alert(email);

//task 7
//  var book = "I am trying to learn from the Book A smarter way to learn JavaScript";
//  alert(book);

// task 8
//  document.write(" <h1 style='color: blue;'>Yah! I can write HTML content through JavaScript </h1>");

// task 9
//  var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
//  alert(design);

// chapter 3

// task 1
//  var age = 20;
//  alert("I am " + age + " years old");

// task 2
// var visitCount = 14;
// alert("You have visited this site " + visitCount + " times");

//  // Get previous count from browser
//     var count = localStorage.getItem("visitCount");

//     // If first time visit
//     if (count === null) {
//         count = 1;
//     } else {
//         count = parseInt(count) + 1;
//     }

//     // Save updated count
//     localStorage.setItem("visitCount", count);

//     // // Show on webpage
//     // document.getElementById("result").innerHTML =
//     //     "You have visited this site " + count + " times";
//         // Show in alert
//     alert("You have visited this site " + count + " times");

//task 3
// var birthYear = 2003;
//  document.write("My birth year is " + birthYear + "<br>");
//  document.write("Data type of my declared variable is number");

//task 4
// var visitorName = "john doe";
// var productTitle = "T-shirt(s)";
// var quantity = 5;
// document.write(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing Store");

// Chapter 4

// task 1
// var userInfo = "Shair Ali Memon , age = 20 , course = Web and Mobile Application Development";
// document.write(userInfo);

// task 2
// legal variable names
// var name;
// var age;
// var course;
// var userName;
// var email;

// illegal variable names
// var 1name;
// var @age;
// var course-name;
// var user name;
// var email#;

//task 3
// var heading = "Rules for naming JS variables";
// document.write("<h1>" + heading + "</h1>");
// document.write("Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable <br>");
// document.write("Variables must begin with a letter, $ or _. For example: $name, _name or name <br>");
// document.write("Variable names are case sensitive <br>");
// document.write("Variable names should not be JS keywords");

// chapter 5

// task 1
// var a =3;
// var b =5;
// var c = a + b;
// document.write("Sum of " + a + " and " + b + " is " + c);

// task 2
// var a = 3;
// var b = 5;
// var c = a - b;
// var d = a * b;
// var e = a / b;
// var f = a % b;
// document.write("Subtraction of " + a + " and " + b + " is " + c);
// document.write("<br>Multiplication  of " + a + " and " + b + " is " + d);
// document.write("<br>Division of " + a + " and " + b + " is " + e);
// document.write("<br>Modulus of " + a + " and " + b + " is " + f);

//task 3
// var a;
// document.write("Value after variable declaration is: " + a);
// a = 5;
// document.write("<br>Initial value: " + a);
// a++;
// document.write("<br>Value after increment is: " + a);
// a = a + 7;
// document.write("<br>Value after addition is: " + a);
// a--;
// document.write("<br>Value after decrement is: " + a);
// var remainder = a % 3;
// document.write("<br>The remainder is: " + remainder);

//task 4
// var ticketPrice = 600;
// var numberOfTickets = 5;
// var totalCost = ticketPrice * numberOfTickets;
// document.write("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR");

//task 5
// var tableOf = 4;
// document.write("Table of " + tableOf + "<br>");
// for (var i = 1; i <= 10; i++) {
//     var result = tableOf * i;
//     document.write(tableOf + " x " + i + " = " + result + "<br>");
// }

//task 6
// var celsiusTemp = 25;
// var fahrenheitTemp = (celsiusTemp * 9) / 5 + 32;
// document.write(celsiusTemp + "°C is " + fahrenheitTemp + "°F <br>");
// var fahrenheitTemp2 = 70;
// var celsiusTemp2 = ((fahrenheitTemp2 - 32) * 5) / 9;
// document.write(fahrenheitTemp2 + "°F is " + celsiusTemp2 + "°C");

//task 7
// var item1Price = 650;
// var item2Price = 100;
// var item1Quantity = 3;
// var item2Quantity = 7;
// var shippingCharges = 100;
// var totalCost = item1Price * item1Quantity + item2Price * item2Quantity + shippingCharges;
// document.write("Price of item 1 is " + item1Price + " PKR <br>");
// document.write("Quantity of item 1 is " + item1Quantity + "<br>");
// document.write("Price of item 2 is " + item2Price + " PKR <br>");
// document.write("Quantity of item 2 is " + item2Quantity + "<br>");
// document.write("Shipping Charges " + shippingCharges + " PKR <br><br>");
// document.write("Total cost of your order is " + totalCost + " PKR");

//task 8
// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%");

//task 9
// var usDollars = 10;
// var saudiRiyals = 25;
// var pkrFromUSD = usDollars * 104.80;
// var pkrFromRiyals = saudiRiyals * 28;
// var totalPKR = pkrFromUSD + pkrFromRiyals;
// document.write("Total Currency in PKR: " + totalPKR);

//task 10
// var number = 10;
// var result = ((number + 5) * 10) / 2;
// document.write("The result of the expression is: " + result);

//task 11
// var calculatorHeading = "Age Calculator";
// var currentYear = new Date().getFullYear();
// var birthYear = 2003;
// var age = currentYear - birthYear;
// document.write("<h1>" + calculatorHeading + "</h1>");
// document.write("Current Year: " + currentYear + "<br>");
// document.write("Birth Year: " + birthYear + "<br>");
// document.write("Your Age: " + age);

//task 12
// var heading = "The Geometrizer";
// var radius = 20;
// var circumference = 2 * Math.PI * radius;
// var area = Math.PI * Math.pow(radius, 2);
// document.write("<h1>" + heading + "</h1>");
// document.write("Radius of a circle: " + radius + "<br>");
// document.write("The circumference is: " + circumference.toFixed(2) + "<br>");
// document.write("The area is: " + area.toFixed(2));

//task 13
var lifetimeSupplyHeading = "The Lifetime Supply Calculator";
var favoriteSnack = "Chocolate Chip";
var currentAge = 20;
var maxAge = 80;
var amountPerDay = 3;
var yearsRemaining = maxAge - currentAge;
var totalSnacksNeeded = yearsRemaining * 365 * amountPerDay;
document.write("<h1>" + lifetimeSupplyHeading + "</h1>");
document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br>");
document.write("You will need " + totalSnacksNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge);


