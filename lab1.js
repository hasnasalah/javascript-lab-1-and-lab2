// Task 1: Flexible String Manipulation with Functions
// Create a function called formatFullName that takes two parameters: firstName and lastName.
//  The function should return the full name in the format lastName, firstName.
// Format the firstName and lastName so that the first letter of each is always capatilized.
// Add a condition that checks if either the first or last name is missing. If so, return a string saying “Invalid name input.”


function formatFullName (firstName,lastName){
let fullName;
firstName=firstName.charAt(0).toUpperCase()+firstName.slice(1);
lastName=lastName.charAt(0).toUpperCase()+lastName.slice(1);
fullName=firstName+" "+lastName
if((firstName.length===0)||(lastName.length===0)){
return console.log("Invalid name input")
}
else{
return console.log(fullName)
}
}
formatFullName("","hasna");//checking if name is not empty
formatFullName("hasna","ben jillali"); 

// Task 2: Mathematical Operations with Multiple Parameters
// Write a function called calculateTotalCost that takes three parameters: price, quantity, and taxRate.
// The function should calculate the total cost of items, including tax. Use the formula: totalCost = (price * quantity) * (1 + taxRate).
// Ensure that price, quantity, and taxRate are all valid numbers. If any are invalid, return a string: “Invalid input.”



// function calculateTotalCost(price,quantity,taxRate){
//  if (
//     typeof price !== 'number' 
//     || typeof quantity !== 'number'
//     || typeof taxRate !== 'number'
//     || price<0 
//     || quantity<0 
//     || taxRate<0 ){
//   return console.log("Invalid input");
//  }

//   let   totalCost = (price * quantity) * (1 + taxRate)
//        return console.log(totalCost);
    
// }

// Task 3: Functions with Conditional Logic
// Write a function called checkEligibility that takes two parameters: age and isEmployed. 
// The function should check if a person is eligible for a program based on the following rules:
// If the person is over 18 and employed, they are eligible.
// If the person is over 18 but unemployed, they are conditionally eligible.
// If the person is 18 or younger, they are not eligible.
// Return an appropriate string message for each scenario
function  checkEligibility(age,isEmployed){
 
    if(age>18 && isEmployed==true){
   return console.log(" The person is eligible to the program");
    }
    else if(age>18 && isEmployed==false)
        {
          return console.log(" The person is conditionally eligible to the program");
    }
    else 
      return console.log(" The person is not eligible to program");    
}
checkEligibility(16,true)
checkEligibility(50,true)
checkEligibility(20,false)

// Task 4: Refactoring for Reusability
// Refactor the calculateTotalCost function from Task 2 to include an optional discount parameter. 
// If the discount is provided, the function should subtract the discount from the total cost before applying tax.
// If no discount is provided, calculate the total cost as before.

function calculateTotalCostWithDiscount(price,quantity,taxRate,discount){
 if (
    typeof price !== 'number' 
    || typeof quantity !== 'number'
    || typeof taxRate !== 'number'
    ||typeof discount !== 'number'
    || price<0 
    || quantity<0 
    || taxRate<0 
    || discount<0){
  return console.log("Invalid input");
 }
 let totalCostBeforeTax= (price * quantity);
 let discountedCost=totalCostBeforeTax*(discount/100);
 let totalCostWithoutDiscount =(price * quantity) * (1 + taxRate);

  if(discount>0){
    return console.log((totalCostBeforeTax-discountedCost)* (1 + taxRate));
  }
  else
       return console.log( totalCostWithoutDiscount);
    
}
  calculateTotalCost("","","",0);
// validate the method with 0 discount 
calculateTotalCostWithDiscount(25,5,0.07,0)
// validate the method with 10% discount 
calculateTotalCostWithDiscount(25,5,0.07,10)