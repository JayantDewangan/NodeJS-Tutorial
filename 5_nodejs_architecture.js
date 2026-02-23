/*
***HOW NODEJS WORKS?

=> NodeJS architecture : 
- It all starts from a CLIENT(you, me, us..), the client requests to the SERVER which is made in NodeJS.
- Inside the NodeJS server we have "EventQueue", all the requests are queued to this EventQueue.
- After that the requests goes to the "EventLoop", the event loop is a loop that keeps a watch to the EventQueue everytime and checks whether ki kahi koi request toh nahi hai 
- Toh jaise hi EventLoop ko koi bhi request dikhta hai toh vo on the basis of FIFO principle request ko uthata hai.
- Abb jis bhi request ko humne eventqueue se uthaya hai vo 2 tareeke ki request ho sakti hai ek toh hai "BLOCKING OPERATION/REQUEST" or "NON-BLOCKING OPERATION/REQUEST"
- Blocking request is also known as "Synchronous task"!!
- Non-Blocking request is also known as "Asynchronous task"!!
- If the process is blocking that is synchronous then they don't need any thread(or worker), just handled by main thread and return the response!
- But if the request is a non-blocking request then it needs thread(or worker) to execute the task in the background until it gets completed so that the entire flow of the program won't stop. As soon as the thread(worker) complete the task the response of that task return too.
- Now since we have limited number of threads(i.e 4) in the thread pool, hence it generates scalability issues hence it is always recommended to make blocking request instead of non-blocking one.
- Default Thread pool size = 4, but ,max size humare jitne CPU ke core hai utne ho sakta hai, like agar 8Core vala processor hai toh uske thread ka size 8 ho sakta hai!
*/

const fs = require('fs');
const os = require('os')

// Sync... : Blocking request
console.log("1");
const result = fs.readFileSync("a.txt","utf-8"); 
console.log(result);
console.log("2")
    /*
        SYNC RESULT : 
        1
        Hello World-1
        2
    */

// Async... : Non-Blocking request 
console.log("1");
fs.readFile("b.txt","utf-8",(err,result)=>{
    if(err){
        console.log(`Error : ${err}`);
    }
    else{
        console.log(result);
    }
})
console.log("2");

    /*
        ASYNC-RESULT :
        1
        2
        Hello World-2
    */


// OS :
console.log(os.cpus().length)