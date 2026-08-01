//JS......................................................................................................................
//JavaScript Full Course 
//part 1 ----- JavaScript - Learn Everything | Sheryians Coding School




//Rock-Paper-Scissors Game

//M-1
// function rps(user , computer) {
//     if(user === computer) return "It's a tie!";
//     if(user === "rock" && computer === "scissors") return "You win! Rock crushes Scissors.";
//     if(user === "paper" && computer === "rock") return "You win! Paper covers Rock.";
//     if(user === "scissors" && computer === "paper") return "You win! Scissors cut Paper.";
//     return "You lose!";
// }
// console.log(rps("rock", "scissors"));

//M-2
// function rps(user , computer) {
//     if(user === computer){
//         return "It's a tie!";
//     }
//     if(user === "rock") {
//         if(computer === "scissors") {
//             return "You win! Rock crushes Scissors.";
//         } else {
//             return "You lose! Paper covers Rock.";
//         }
//     }
//     if(user === "paper") {
//         if(computer === "rock") {
//             return "You win! Paper covers Rock.";
//         } else {
//             return "You lose! Scissors cut Paper.";
//         }       
//     }
//     if(user === "scissors") {
//         if(computer === "paper") {
//             return "You win! Scissors cut Paper.";
//         } else {
//             return "You lose! Rock crushes Scissors.";
//         }       
//     }
// }

// console.log(rps("rock", "scissors"));




//FOR LOOP
// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }




//WHILE LOOP
// let i = 1;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }




//DO WHILE LOOP
//  let i = 10;
//  do {
//      console.log(i);
//      i++;
//  } while (i <= 5);



// questions basic

//print even numbers from 1 to 20
// for(let i = 1; i <= 20; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }   
// }
    
//print odd numbers from 1 to 20
// for (let i = 1; i <= 20; i++){
//     if(i % 2 !== 0){
//         console.log(i);
//     }
// }

//multiplication table of 5
// for (let i = 1; i <= 10; i++){
//     console.log(`5 x ${i} = ${5 * i}`);
// }

//sum of num 10 to 25 using loop 
// let sum = 0;
// for (let i = 10; i <= 25; i++){
//     sum += i;
// }
// console.log(`Sum of numbers from 10 to 25 is: ${sum}`);

//factorial of num 6
// let factorial = 1;
// for (let i = 1; i <= 6; i++){
//     factorial *= i;
// }
// console.log(`Factorial of 6 is: ${factorial}`);  

//reverse a num 12345
// let num = 12345;
// let reversed = 0;
// while (num > 0){ 
//     let digit = num % 10;
//     reversed = reversed * 10 + digit;
//     num = Math.floor(num / 10);
// }
// console.log(`Reversed number is: ${reversed}`);  

//find the largest num in array [3, 7, 2, 9, 4]
// let numbers = [3, 7, 2, 9, 4];
// let largest = numbers[0];    
// for (let i = 1; i < numbers.length; i++){
//     if (numbers[i] > largest){
//         largest = numbers[i];
//     }
// }
// console.log(`The largest number is: ${largest}`);
0 

//ask user for a num and print whether its is even or odd
// let userInput = prompt("Enter a number: ");
//  if (userInput % 2 === 0){
//      console.log(`${userInput} is even.`);
//     } else {
//         console.log(`${userInput} is odd.`);
//     }   

//print num until use get multi of 7
// let num = 1;
// while (num % 7 !== 0){
//     console.log(num);
//     num++;
// }
// using break statement 
// let num = 1;
// while (true){
//     console.log(num);
//     if (num % 7 === 0){  
//         break;
//     }
//     num++;
// }
// using for loop
//  for (let i = 1; ; i++){
//     console.log(i);  
//
//     if (i % 7 === 0){
//         break;
//     }
// }    




//functions basic............................................


// function declaration
// function f.name(){
//     //function body
// }
// function f.name();


//function expression
// let f.name = function(){
//     //function body
// };
// f.name();

//arrow function
// let f.name = () => {
//     //function body
// };
// f.name();



// function to add two numbers

// function add(a, b){        //function add(a, b){
//     return a + b;          //console.log(a + b);
// }                          //}
// console.log(add(3, 5));    //add(3, 5);


// default parameters
// function add(a = 0, b = 0){
//     console.log(a + b);
// }   
// add();

//rest parameter
// function abcd(...val){
//     console.log(val);
// }
// abcd(1, 2, 3, 4, 5);


//first class functions -> concept hai and vo hai ki ``function ko value ki tarah treat krta hai , value ke place mai function 
//  function abcd(val) {
//     val();
// }
// abcd(function() {
//     console.log("Hello!");
// })

//higher order functions -> wo function hota hai jo ki return kare function ya fir acceept kare ek function apne parameters main 
// function abcd(val) {  
// }
// abcd(function() {
    
// })

// or 

// function abcd() {
//     return function() {
//         console.log("Hello from the returned function!");

//     }
// }
// abcd()();




//pure functions -> jo function apne bahar ke kisi bhi variable ko access na kare aur na hi modify kare
//impure functions -> jo function apne bahar ke kisi bhi variable ko access kare ya fir modify kare



//closures -> jab ek function apne outer function ke scope mai defined variable ko access krta hai to ise closure kehte hai
// function outer() {
//     let count = 0;
//     return function inner() {
//         count++;
//         console.log(count);
//     }
// }
// let counter = outer();
// counter();
// counter();
// counter();



//lexical scope -> jab ek function apne outer function ke scope mai defined variable ko access krta hai to ise lexical scope kehte hai



//IIFE -> Immediately Invoked Function Expression - ek aisa function jo define hote hi turant invoke (call) ho jata hai
// (function() {
//     console.log("This is an IIFE!");
// })();


 
//Hoisting difference between function declaration and function expression



// question ................................................



//pass a function and execute it inside
// function executeFunction(func) {
//     func();
// }
// executeFunction(function() {
//     console.log("Function executed!");
// });



//  use rest parameter to accept any number of scores and return their total
// function totalScores(...scores) {
//     let total = 0;
//     scores.forEach(function(val) {
//         total += val;
//     });
//     return total;
// }
// console.log(totalScores(85, 90, 78, 92));




//write a bmi calculator function that takes weight in kg and height in meters and returns bmi
// function calculateBMI(weight, height) {
//     let bmi = weight / (height * height);
//     return bmi.toFixed(2);
// }
// console.log(calculateBMI(70, 1.75));




//create a reusable discount calculator function that takes price and discount percentage and returns discounted price
// function discountcalculator(discount) {
//     return function(price) {
//         return price - (price * discount / 100);
//     };
// }

// let tenPercentDiscount = discountcalculator(10);
// tenPercentDiscount(200);
// console.log(tenPercentDiscount(200));




//CREAT A COUNTER USING CLOSURE THAT INCREMENTS AND DECREMENTS A VALUE
// function Counter() {
//     let count = 0;
//     return function() {
//         count++;
//         return count;
//     };
// }
// let c = Counter();  
// console.log(c()); 
// console.log(c());
// console.log(c()); 




//create a pure function to tranform a value 
// function transform(value) {
//     return value.toUpperCase();
// }
// console.log(transform("hello"));




//use IIFE to create a private variable that cannot be accessed from outside
// (function() {
//     let privateVariable = "I am private!";
//     console.log(privateVariable);
// })();
// console.log(privateVariable); // Error: privateVariable is not defined




//ARRAYS.................................................................................................................

// ARRAY METHODS
//let fruits = ["apple", "zanana", "cherry"];

// //push
// fruits.push("date");
// console.log(fruits);
// //pop
// let lastFruit = fruits.pop();
// console.log(lastFruit);  
// console.log(fruits);
// //shift
// let firstFruit = fruits.shift();
// console.log(firstFruit); 
// console.log(fruits);
// //unshift
// fruits.unshift("avocado");
// console.log(fruits);
//indexOf
// let index = fruits.indexOf("banana");
// console.log(index);
// //slice
// let citrus = fruits.slice(1, 3);
// console.log(citrus);
// //splice
// fruits.splice(1, 1, "blueberry");
// console.log(fruits);
// //forEach
// fruits.forEach(function(fruit) {
//     console.log(fruit);
// });
// // reverse
// fruits.reverse();
// console.log(fruits);
// // sort
// let sr = fruits.sort(function(a, b) {
//     return a-b;
// });
// console.log(sr);
// //map 
// let arr=[1,2,3,4,5];
// let newarr=arr.map(function(val){
//     return val * 2; // output: [2, 4, 6, 8, 10]
//     return 12; // output: [12, 12, 12, 12, 12]
//     if(val % 2 === 0) return val * 2; // output: [undefined, 4, undefined, 8, undefined]
// });  
// console.log(newarr);
// //filter 
// let filteredarr=arr.filter(function(val){
//     return val % 2 === 0; // output: [2, 4]
// });  
// console.log(filteredarr);
// //reduce
// let sum=arr.reduce(function(accumulator, val){
//     return accumulator + val; // output: 15
// }, 0);  
// console.log(sum);
// //find
// let found=arr.find(function(val){
//     return val > 3; // output: 4
// });  
// console.log(found);
// //findIndex    
// let foundIndex=arr.findIndex(function(val){
//     return val > 2; // output: 2
// });  
// console.log(foundIndex);
// //some
// let hasEven=arr.some(function(val){
//     return val % 2 === 0; // output: true
// });
// console.log(hasEven);
// //every
// let allEven=arr.every(function(val){ 
//     return val % 2 === 0; // output: false
// });
// console.log(allEven);    






// Destructuring Arrays -> ek technique hai jisse hum array ke elements ko alag alag variables mai assign kar sakte hain
// let colors = ["red", "green", "blue"];
// let [firstColor, secondColor, thirdColor] = colors;
// console.log(firstColor); // Output: red
// console.log(secondColor); // Output: green
// console.log(thirdColor); // Output: blue   



// Spread Operator -> ek syntax hai jisse hum array ya object ke elements ko expand kar sakte hain
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let combined = [...arr1, ...arr2];
// console.log(combined); // Output: [1, 2, 3, 4, 5, 6]

//add ind at the start of array , using spread operator 
// let countries = ["USA", "Canada", "Mexico"];
// let updatedCountries = ["India", ...countries];
// console.log(updatedCountries); // Output: ["India", "USA", "Canada", "Mexico"]

//objects.................................................................................................................
//skip for now.........................................................................................................














//Part 2 ------ Master JavaScript & Become a Real Developer



//The DOM Document Object Model (DOM).......................................................
// DOM Tree Structure nodes , elements , text , comments

//selecting elements

//getElementById
// let header = document.getElementById("abcd");
// console.dir(header);

//getElementsByClassName 





//attributes manipulation 

let img =document.querySelector("img");
// console.dir(a);
// a.href="https://www.google.com";

img.setAttribute(
    "src",
    "https://plus.unsplash.com/premium_photo-1661764559771-8f78623b352c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fGNocmlzdG1hc3xlbnwwfHwwfHx8MA%3D%3D");
let h1 = document.querySelector("#abc");
console.dir(#abc);
h1.textContent = "I love JavaScript";
h1.style.color = "blue";
h1.style.backgroundColor = "yellow";