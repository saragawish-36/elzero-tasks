/*
let a = 21;
let b = 20;

console.log("Write Your Code Here"); // _21_2021_2021_2021_20_
*/
let a = 21;
let b = 20;

console.log(`_${a}_${b}${a}_${b}${a}_${b}`)

/*
`I'm In
\\
Love \\ """ '''
++ With ++
\"""\"""
""JavaScript""``
*/

//! concatctenation 
console.log('I\'m In\n\\\\\nLove \\\\ \"\"\" \'\'\'\n++ With ++\n\\\"\"\"\\\"\"\"\n\"\"JavaScript\"\"``');

/*

console.log("Add Code Here"); // Normal Concatenate => 1020
console.log("Add Code Here"); // Normal Concatenate => String
console.log("Add Code Here"); // Template Literals Way => 1020
console.log("Add Code Here"); // Template Literals Way => String

console.log("Add Code Here");
/*
  Normal Concatenate
  20
  10
*/

// console.log("Add Code Here");
/*
  Template Literals Way
  20
  10
*/  

let numO= 10
let numT=20
console.log(`${numO}${numT}`)
console.log(typeof (numO + "" + numT));
console.log(numO,numT)
console.log(numO+""+numT)
console.log(typeof (numO + "" + numT));

//! style h1 element
document.write("<h1>elzero</h1>");
document.querySelector("h1").style.color="blue";
document.querySelector("h1").style.fontSize="80px";
document.querySelector("h1").style.fontWeight="bold";
document.querySelector("h1").style.fontFamily="Arial";
document.querySelector("h1").style.textAlign="center";

//! make styles in console
console.log(
  "%celzero %cweb %cschool",
  "color:red; font-weight:bold; font-size:40px;",
  "color:green; font-weight:bold; font-size:40px;",
  "background-color:blue; color:white; font-weight:bold; font-size:40px;"
);

//! make groups in console
console.group("group 1");
console.log("message 1");
console.log("message 2");
console.group("child group");
console.log("message 1");
console.log("message 2");
console.group("child2group");
console.log("message 1");
console.log("message 2");
console.groupEnd();
console.groupEnd();
console.groupEnd();
console.group("group 2");
console.log("message 1");
console.log("message 2");

//! make table in console
console.table(["Elzero", "Ahmed", "Sameh", "Gamal", "Aya"]);

//!comment 
// console.log("Iam In Console");
// document.write("Iam In Page");
/*console.log("Iam In Console");
document.write("Iam In Page");*/