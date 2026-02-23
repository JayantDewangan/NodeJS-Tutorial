// console.log("Hello world");
// console.log(global);
// console.log(process);


// importing generateRandomNumber from util.js using COMMONJS module system:  

// single imports : 
// const generateRandomNumber = require('./utils');

// multiple imports : 
// const { generateRandomNumber, celciusToFahrenheit } = require('./utils');

// console.log(`Random number : ${generateRandomNumber()}`);
// // we can also export objects, arrays and other types of data

// console.log(`15 degree celcius = ${celciusToFahrenheit(15)} Fahrenheit`)


// importing using ES module syntax : for this go to package.json and add : "type": "module"

// import { getPost } from "./postController.js"; // curly braces required because we are not exporting it as default, also we need to use .js in ES module unless it will give error.

import getPost, { getPostLength } from "./1_3_postController.js" // since getPostLength function normally export hua naa ki default banke isliye humko curly { } braces ka use karna pada

console.log(getPost())
console.log(`Post length : ${getPostLength()}`)