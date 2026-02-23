/*
File handling means file ke upar operations karna like hum file ko create kar sakte hai, hum file se read kar sakte hai..etc
*/

import fs from 'fs'; // according to ES module
// const fs = require('fs');  // according to commonJS module
import fsp from 'fs/promises'; // promises version

// READING FILE :
// readFile() - callback : asynchronous 
fs.readFile('./test.txt','utf-8',(err, data)=>{
    if(err) throw err;
    console.log(data);
})

// readFileSync() - synchronous 
const data = fs.readFileSync('./test.txt','utf-8');
console.log(data);

// readFile() - Promise : .then() version
fsp.readFile('./test.txt', 'utf-8')
  .then((data) => console.log(data))
  .catch((err) => console.log(err)); 

// readFile() - Promise : async-await version 
const readFile = async ()=>{
    try{
        const data = await fsp.readFile('./test.txt', 'utf-8');
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
}
readFile();


// WRITING FILE :
// writeFile() - callback : asynchronous
fs.writeFile('test2.txt', "Hello there. How are you doing?",(err)=>{
    if(err) throw err;
})

// writeFileSync() - synchronous
fs.writeFileSync("test3.txt","Hello world.");

// writeFile() - promise : async-await version
const writeFile = async ()=>{
    try{
        await fsp.writeFile("test3.txt","Hello, I am writing to thi file.");
    }
    catch(err){
        console.log(err);
    }
} // But this will update the content of the file to this content, so to just add the texts to existing file we append the content
writeFile()

// APPEND FILE : 
const appendFile = async ()=>{
    try{
        await fsp.appendFile('./test3.txt', '\nThis is appended text.');
        console.log("File appended to.");
    }
    catch(error){
        console.log(error);
    }
}
appendFile();