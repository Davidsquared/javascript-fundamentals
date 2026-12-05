/*
TITLE: BMI Calculator
AUTHOR: David Toluwanimi
*/

// variable declaration
let massMark = 78;
let heightMark = 1.69;
let massJohn = 92;
let heightJohn = 1.95;
function BMI_Calculator ( massOfPerson, heightOfPerson){};

//Calculating BMI
let BMIMark = BMI_Calculator(massMark, heightMark);
let BMIJohn = BMI_Calculator(massJohn, heightJohn);
console.log ("John's BMI is " + BMIJohn + " and Mark's BMI is " + BMIMark);






//functions creation
function BMI_Calculator ( massOfPerson, heightOfPerson){
    let BMI = massOfPerson / (heightOfPerson**2);
    return BMI;
}