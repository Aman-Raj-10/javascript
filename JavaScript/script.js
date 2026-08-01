//JS......................................................................................................................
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


 
//return value
// function multiply(a, b){
//     return a * b;
// }
// let result = multiply(4, 6);
// console.log(result);


//early return
// function checkEven(num){
//     if (num % 2 !== 0){
//         return "Odd number";
//     }
//     return "Even number";
// }
// console.log(checkEven(7));
