// assignment 2 
// chap 10 
 

// q1 

// let cityName = prompt("enter a city name:");
// if (cityName.toLowerCase() === "karachi") {
//   alert("Welcome to the city of lights");
// }



// q2
// let gender = prompt("enter your gender:" );
// if (gender.toLowerCase() ===  "male" )  {
//   alert("Good Morning Sir. ") ;
// } else if (gender.toLowerCase() === "female") {
//   alert("Good Morning ma'am . ");
// }


// q3
// let signalColor = prompt("Enter the color of the traffic signal:");
// if (signalColor.toLowerCase() === "red") {
//   alert("Must Stop");
// } else if (signalColor.toLowerCase() === "yellow") {
//   alert("Ready to move");
// } else if (signalColor.toLowerCase() === "green") {
//   alert("Move now");
// }


// q4 
//  let remainingFuel = +prompt("enter remaining fuel in liters:")  ;
// if  ( remainingFuel < 0.25) {
//   alert ("Please refill the fuel in your car");
// }


// q5
// part a is giving error 
// part b display is not showing 
// part c condition 2 is true ,condition 4 is true 
// part d The cost equals
// part e True
// part f car is smaller than cat



// q6

// let  subject1   = +prompt( "enter marks for subject 1:")  ;
// let subject2 = +prompt("enter marks for subject 2:")  ;
// let   subject3 = +prompt( " enter marks for subject 3:");
// let   totalMarks = +prompt("ENTER total marks:"  ) ;
//  let   marksObtained =  subject1 + subject2 +  subject3;
// let percentage = ( marksObtained / totalMarks)  * 100;
//  let grade ;
// let remarks ;

// if (percentage >= 80) {
//   grade = "A-one";
//   remarks = "Excellent";
// } else if (percentage  >= 70) {
//   grade = "A" ;
//   remarks = " Good";
// } else if (percentage >= 60) {
//   grade = " B";
//   remarks = "You need to improve";
// } else  {
//   grade  = "Fail";
//   remarks  = "Sorry";
//  }

// document.write( "<h1>Marks Sheet</h1>");

// document.write(" <p>Total marks: " + totalMarks + "</p>");
// document.write(" <p>Marks obtained: " + marksObtained + "</p>");

// document.write("<p> Percentage: " + percentage.toFixed(2) + "%</p>");

// document.write("<p> Grade: "  +  grade + "</p>");
// document.write("<p> Remarks: " + remarks + "</p>");



// q7

// let secretNumber = 7; 

// let userGuess = +prompt("Guess a number between 1 and 10:");

// if (userGuess === secretNumber) {

//   alert("Bingo! Correct answer");

// } else if (userGuess + 1 === secretNumber  || userGuess - 1 === secretNumber) {
//   alert("Close enough to the correct answer");
// } else {

//   alert("Sorry, that's not it.");
// }




// q8
// let number = +prompt("Enter a number to check divisibility by 3:");
// if (number % 3 === 0) {

//   alert("The number is divisible by 3.");
// } else {
//   alert("The number is not divisible by 3.");
// }





// q9

// let number = +prompt("Enter a number:");
// if (number % 2 === 0) {
//   alert("The number is even.");
// } else { 
     

//   alert("The number is odd.");
// }

// q10

// let temperature = +prompt("Enter the temperature:");
// if (temperature > 40) {
//   alert("It is too hot outside.") ;

// } else if (temperature > 30) {
//   alert("The Weather today is Normal");

// } else if (temperature > 20) {
//    alert("Today's Weather is cool.") ;
// }   else if (temperature > 10) {
//       alert("OMG! Today's weather is so Cool.") ;
//    }


// q11

// let num1 = +prompt("Enter the first number:")  ;
// let num2 = +prompt("Enter the second number:") ;
// let operation = prompt("Enter the operation  (+, -, *, /, %):");
// let result;

// if (operation === "+") {
//   result = num1 + num2;
// } else if (operation === "-") {
//   result = num1 - num2;
// } else if (operation === "*") {
//   result = num1 * num}


// alert("The result is: " + result



//      chapter 12 to 13 
// q1
// let char = prompt("Enter a character:");
// let asciiCode = char.charCodeAt(0);
// if (asciiCode >= 65 && asciiCode <= 90) {
//   alert("The character is an uppercase letter.");
// } else if (asciiCode >= 97 && asciiCode <= 122) {
//   alert("The character is a lowercase letter.");
// } else if (asciiCode >= 48 && asciiCode <= 57) {
//   alert("The character is a number.");
// } else {
//   alert("The character is not a number or a letter.");
// }


// q2
// let num1 = +prompt("Enter the first integer:");
// let num2 = +prompt("Enter the second integer:");

// if (num1 > num2) {
//   alert(num1 + " is larger than " + num2);
// } else if (num2 > num1) {
//   alert(num2 + " is larger than " + num1);
// } else {
//   alert("The two integers are equal.");
// }



// q3
// let number = +prompt("Enter a number:");

// if (number > 0) {
//   alert("The number is positive.");
// } else if (number < 0) {
//   alert("The number is negative.");
// } else {
//   alert("The number is zero.");
// }


// q4
// let char = prompt("Enter a character:");
// char = char.toLowerCase();
// if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
//   alert("True: It is a vowel.");
// } else {
//   alert("False: It is not a vowel.");
// }



// q5
// let correctPassword = "mypassword112233";
// let userPassword = prompt("Please enter your password:");

// if (userPassword === "") {
//   alert("Please enter your password");

// } else if (userPassword === correctPassword) {
//   alert("Correct! The password you entered matches the original password");
// } else {
//   alert("Incorrect password");
// }

// q6

// var greeting;
// var hour = 13;
// if (hour < 18) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }



// chapter 14 
// q1
// let studentNames = [];
// q2
// let studentNames = new Array() ;
// q3
// 
// let fruits = ["Apple", "Banana", "Orange"];
// q4
// let numbers = [10, 20, 30, 40];
// q5
// let flags = [true, false, true];
// q6
// let mixedArray = ["Laptop", 2024, true, 5.5];




// q7
// let qualifications = ["SSC", "HSC", "BCS" "BCOM", "MS", "M. PhIl.", "PHD"] ;
// document.write("<h2>qualifications:   </h2>");
// document.write("<ol>");
// for (let i = 0; i < qualifications.length; i++ ) {

//     document.write("<li>" + qualifications[i] + "</li>");
// }
// document.write("</ol>");
// q8
// 
// 
// 