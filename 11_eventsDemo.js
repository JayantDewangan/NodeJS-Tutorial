/*
The events module in Node.js is at the heart of its event‑driven architecture. It allows objects to emit and listen for events, making asynchronous programming more natural.
*/

import { EventEmitter } from 'events';

// 1. Create an event emitter instance
const myEmitter = new EventEmitter();

function greetHandler(name){
    console.log('Hello '+ name);
}

function goodbyeHandler(name){
    console.log("Goodbye " + name);
}

// Register event listeners : 
myEmitter.on('greet', greetHandler);
myEmitter.on('goodbye', goodbyeHandler);

// Emit events : 
myEmitter.emit('greet','John');
myEmitter.emit('goodbye','John');

// Error Handling : 
myEmitter.on('error', (err)=>{
    console.log('An Error Occured:',err);
});

// Simulate error :
myEmitter.emit('error', new Error('Something went wrong'));