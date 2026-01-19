var num = 1;
var newNum = num++;

console.log("num:", num);
console.log("newNum:", newNum);
var num = 1;
var newNum = num--;

console.log("num:", num);
console.log("newNum:", newNum);
var num = 1;
var newNum = --num;

console.log("num:", num);
console.log("newNum:", newNum);
var totalCost = 1 + 3 * 4;
console.log("Example 1 totalCost =", totalCost);
var totalCost = 1 + (3 * 4);
console.log("Example 2 totalCost =", totalCost);
var totalCost = (1 + 3) * 4;
console.log("Example 3 totalCost =", totalCost);
var resultOfComputation = (2 * 4) * 4 + 2;
console.log("Example 4 resultOfComputation =", resultOfComputation);
var resultOfComputation = ((2 * 4) * 4) + 2;
console.log("Example 5 resultOfComputation =", resultOfComputation);
var resultOfComputation = (2 * 4) * (4 + 2);
console.log("Example 6 resultOfComputation =", resultOfComputation);
alert("Thanks for your input!");

var message = "Thanks for your input!";
alert(message);

var userName = "Susan";
alert("Thanks, " + userName + "!");

var message2 = "Thanks, ";
var banger = "!";

alert(message2 + userName + banger);

var customMess = message2 + userName + banger;
alert(customMess);
var name = prompt("What is your name?", "Shehroz");
alert("Welcome, " + name);

var numberOfCats = prompt("How many cats?");
var result = numberOfCats + 1;
alert("Result is: " + result);
// 1) Equality operator ===
var firstName = "Mark";
var lastName = "Myers";
var fullName = firstName + " " + lastName;

if (fullName === "Mark Myers") {
    alert("Names match!");  
}

console.log("Rose === rose:", "Rose" === "rose"); // false

var yourTicketNumber = 123456;

if (yourTicketNumber !== 487208) {
    alert("Better luck next time.");  
}

console.log("Rose !== rose:", "Rose" !== "rose"); // true

if (1 > 0) { console.log("1 > 0 is true"); }
if (0 < 1) { console.log("0 < 1 is true"); }
if (1 >= 0) { console.log("1 >= 0 is true"); }
if (1 >= 1) { console.log("1 >= 1 is true"); }
if (0 <= 1) { console.log("0 <= 1 is true"); }
if (1 <= 1) { console.log("1 <= 1 is true"); }
var x = prompt("Where does the Pope live?");

if (x === "Vatican") {
    alert("Correct!");
}

x = prompt("Where does the Pope live?");

if (x === "Vatican") {
    alert("Correct!");
} else {
    alert("Wrong answer");
}

x = prompt("Where does the Pope live?");
var score = 10;
var userIQ = "normal";
var correctAnswer = "Vatican";

if (x === correctAnswer) {
    alert("Correct!");
} else {
    score--;
    userIQ = "problematic";
    alert("Incorrect");
}

console.log("Score:", score);
console.log("User IQ:", userIQ);

x = prompt("Where does the Pope live?");
correctAnswer = "Vatican";

if (x === correctAnswer) {
    alert("Correct!");
} else if (x === "Rome") {
    alert("Incorrect but close");
} else {
    alert("Incorrect");
}
var weight = 320;
var time = 5.5;

if (weight > 300 && time < 6) {
    alert("Come to our tryout!");
} else {
    alert("Come to our cookout!");
}

var age = 20;
var gender = "male";

if (weight > 300 && time < 6 && age > 17 && gender === "male") {
    alert("Come to our tryout!");
} else {
    alert("Come to our cookout!");
}

var SAT = 1200;
var GPA = 2.3;
var sport = "football";

if (SAT > 1300 || GPA > 2.5 || sport === "football") {
    alert("Welcome to Bubba State!");
} else {
    alert("Have you looked into appliance repair?");
}

var res = "U.S.";
age = 70;

if (age > 65 || age < 21 && res === "U.S.") {
    alert("Pass! (Without parentheses, precedence applies)");
} else {
    alert("Fail!");
}

if ((age > 65 || age < 21) && res === "U.S.") {
    alert("Pass! (Parentheses around OR)");
} else {
    alert("Fail!");
}

if (age > 65 || (age < 21 && res === "U.S.")) {
    alert("Pass! (Parentheses around AND)");
} else {
    alert("Fail!");
}
var x = 10;
var y = 10;
var a = 5;
var b = 5;
var c = 20;
var d = 20;
var g, h = "Success";
var e, f = "Fail";

if ((x === y || a === b) && c === d) {
    g = h;
} else {
    e = f;
}

console.log("Single combined if:");
console.log("g:", g); 
console.log("e:", e); 
g = undefined;
e = undefined;

if (c === d) {                  
    if (x === y) {               
        g = h;
    } else if (a === b) {        
        g = h;
    } else {                     
        e = f;
    }
} else {              
    e = f;
}

console.log("Nested if:");
console.log("g:", g); 
console.log("e:", e); 
var city0 = "Atlanta";
var city1 = "Baltimore";
var city2 = "Chicago";
var city3 = "Denver";
var city4 = "Los Angeles";
var city5 = "Seattle";

alert("Welcome to " + city3); 

var cities = ["Atlanta", "Baltimore", "Chicago", "Denver", "Los Angeles", "Seattle"];

alert("Welcome to " + cities[3]);  
console.log(cities[0]); 
console.log(cities[5]); 

var mixedArray = [1, "Bob", "Now is", true];

console.log(mixedArray[0]); 
console.log(mixedArray[1]);  
console.log(mixedArray[2]);   
console.log(mixedArray[3]); 

console.log("Number of cities: " + cities.length); 
var pets = [];

pets[0] = "dog";
pets[1] = "cat";
pets[2] = "bird";

console.log(pets); 

pets[3] = "lizard";
pets[6] = "snake";

console.log(pets[3]); 
console.log(pets[6]); 
console.log(pets[4]); 
pets[4] = "fish";
pets[5] = "gerbil";

console.log(pets); 

pets[1] = "hamster"; 
console.log(pets); 

pets.pop(); 
console.log(pets); 

pets.push("fish", "ferret");
console.log(pets); 

// =========================
// 1️⃣ IF STATEMENTS EXAMPLE
// =========================

// User se question poochna
var correctAnswer = "Vatican";
var x = prompt("Where does the Pope live?");

// Check answer using if...else
if (x === correctAnswer) {
    var score = 1;
    var userIQ = "genius";
    alert("Correct! Aap ne sahi jawab diya.");
} else {
    alert("Oops! Ye galat jawab hai.");
}

// =========================
// 2️⃣ ARRAYS BASICS
// =========================
var cities = ["Atlanta", "Baltimore", "Chicago", "Denver", "Los Angeles", "Seattle"];
alert("Welcome to " + cities[3]); // "Welcome to Denver"

// Mixed type array example
var mixedArray = [1, "Bob", "Now is", true];
console.log("Mixed array:", mixedArray[0], mixedArray[1], mixedArray[2], mixedArray[3]);

// =========================
// 3️⃣ ADDING AND REMOVING ELEMENTS
// =========================
var pets = [];
pets[0] = "dog";
pets[1] = "cat";
pets[2] = "bird";

// Add more elements
pets[3] = "lizard";
pets[4] = "fish";
pets[5] = "gerbil";
pets[6] = "snake";

// Replace element
pets[1] = "hamster"; 

// Remove last element
pets.pop();

// Add elements at end
pets.push("fish", "ferret");

console.log("Pets array after pop and push:", pets);

// =========================
// 4️⃣ REMOVING, INSERTING, AND EXTRACTING ELEMENTS
// =========================

// Remove first element
pets.shift();

// Add elements at beginning
pets.unshift("fish", "ferret");

// Insert and remove elements anywhere using splice
pets.splice(3, 2, "pig", "duck", "emu"); 
console.log("After splice:", pets);

// Add without removing
pets.splice(2, 0, "rabbit", "hamster");
console.log("Add elements without deleting:", pets);

// Remove without adding
pets.splice(6, 2); 
console.log("After removing elements with splice:", pets);

// Copy elements using slice
var noPets = pets.slice(2, 5); 
console.log("New array using slice:", noPets);
console.log("Original pets array remains:", pets);

// =========================
// 5️⃣ FOR LOOP EXAMPLE (Basic)
// =========================
var cleanestCities = ["Cheyenne", "Santa Fe", "Tucson", "Great Falls", "Honolulu"];
var cityToCheck = prompt("Enter your city:");
var isClean = false;

for (var i = 0; i < cleanestCities.length; i++) {
    if (cityToCheck === cleanestCities[i]) {
        alert("It's one of the cleanest cities!");
        isClean = true;
        break; // stop loop once found
    }
}

if (!isClean) {
    alert("It's not on the list.");
}

// Optional backward loop
for (var i = cleanestCities.length - 1; i >= 0; i--) {
    console.log("Backward loop city:", cleanestCities[i]);
}

// Optional skip every other element
for (var i = 0; i < cleanestCities.length; i += 2) {
    console.log("Every other city:", cleanestCities[i]);
}

// =========================
// 6️⃣ FOR LOOP WITH FLAG, BOOLEAN & DYNAMIC LENGTH
// =========================
var cityToCheck2 = prompt("Enter another city to check:");
var matchFound = false;
var numElements = cleanestCities.length;

for (var i = 0; i < numElements; i++) {
    if (cityToCheck2 === cleanestCities[i]) {
        matchFound = true;
        alert("Yes! Ye city list me hai.");
        break; // loop ko rok do jab match mil jae
    }
}

if (!matchFound) {
    alert("Sorry! Ye city list me nahi hai.");
}

var firstNames = ["BlueRay ", "Upchuck ", "Lojack ", "Gizmo ", "Do-Rag "];
var lastNames = ["Zzz", "Burp", "Dogbone", "Droop"];

var fullNames = [];

for (var i = 0; i < firstNames.length; i++) {
    
    for (var j = 0; j < lastNames.length; j++) {
        
        fullNames.push(firstNames[i] + lastNames[j]);
    }
}

console.log("Generated Rap Star Names:");
for (var k = 0; k < fullNames.length; k++) {
    console.log(fullNames[k]);
}

var cityToCheck = prompt("Enter your city:");

var firstChar = cityToCheck.slice(0, 1);      
var otherChars = cityToCheck.slice(1);        
firstChar = firstChar.toUpperCase();          
otherChars = otherChars.toLowerCase();        
var cappedCity = firstChar + otherChars;

alert("Normalized city name: " + cappedCity);

var month = prompt("Enter a month:");
var charsInMonth = month.length;             
var monthAbbrev = month;

if (charsInMonth > 3) {
    monthAbbrev = month.slice(0, 3);         
}

alert("Month abbreviation: " + monthAbbrev);

var str = prompt("Enter some text:");
var numChars = str.length;                   

for (var i = 0; i < numChars; i++) {
    if (str.slice(i, i + 2) === "  ") {
        alert("Warning: No double spaces allowed!");
        break;                               
    }
}



