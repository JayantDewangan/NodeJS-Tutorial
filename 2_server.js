/*
-> Normally if we make any changes into our server than we need to stop the server and again restart the server. We can remove this pain by using a Dependency known as NODEMON : It automatically save the changes and restarts the server without manually doing it.
npm install -D_nodemon  : -D_ is used to install it as dev dependency which are dependencies that are not needed for production

-> If we want to use .env, install it using : "npm i dotenv" and then go to package.json and to the scripts add this : 
"dev or start" : "nodemon --env-file=.env server.js"
*/

// const http = require('http')  - CommonJS style
import http from 'http'; // - ES Module style
import dotenv from 'dotenv';
dotenv.config();
const PORT = process.env.PORT || 8000; // we will be taking this from .env and we are giving fallback values in case PORT variable is not present in .env file

const server = http.createServer((req, res)=>{
    // we can also set header values : 
    // res.setHeader('Content-Type', 'text/html'); // always set header at the top
    // res.statusCode = 200;
    // instead of writig setHeader and statusCode separately we can combine them using writeHead : 
    res.writeHead(200, { "content-type": 'text/html'})

    res.write('Hello World!');
    res.write('<h1>Hello Word</h1>')

    console.log(req.url);
    console.log(req.method);

    res.end();  // in express no need to use this end as it automatically ends but in nodejs we need to put this.
});

server.listen(PORT, ()=>{
    console.log(`Server running on port : ${PORT}`)
})