/*
In this folder : 
- Building a simple Rest API
- Learning about middleware
- Get request body for POST 

Middlewares are modules or functions that have access to the request and response objects because they sit in between of incoming request and outgoing response
*/

import { createServer } from 'http';
import dotenv from 'dotenv'
dotenv.config()
const PORT = process.env.PORT || 8000

const users = [
    {
        id : 1,
        name : 'John Doe'
    },
    {
        id : 2,
        name : 'Jane Doe'
    },
    {
        id : 3,
        name : 'Jim Doe'
    },
]

// logger middleware :
const logger = (req, res, next) =>{
    console.log(`${req.method} ${req.url}`);
    next();
}

// JSON middleware
const jsonMiddleware =(req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
}

// Route handler for POST /api/users : a bit complex in NodeJs but easy and simple in Express
const createUserHandler = (req, res) => {
    let body = '';
    req.on('data',(chunk)=>{
        body += chunk.toString();
    });
    req.on('end',()=>{
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode = 201;
        res.write(JSON.stringify(newUser));
        res.end();
    })
}

const server = createServer((req, res)=>{

    logger(req, res, ()=>{
        jsonMiddleware(req, res, ()=>{
            if(req.url === '/api/users' && req.method === 'GET'){
                res.write(JSON.stringify(users));
                res.end();
            }
            // for api/users/1 : 
            else if(req.url.match(/^\/api\/users\/([0-9]+)$/) && req.method === 'GET'){ // regular exp
                const id = req.url.split('/')[3];
                const user = users.find((user) => user.id === parseInt(id));
                if(user){
                    res.write(JSON.stringify(user));
                    res.end();
                }
                else{
                    res.setHeader('Content-Type' , 'Application/json');
                    res.statusCode = 404;
                    res.write(JSON.stringify({message: "User not found"}));
                    res.end();
                }
            }
            // POST request :
            else if(req.url === '/ api/users' && req.method === 'POST'){
                createUserHandler(req, res);
            }
            else{
                res.statusCode = 404;
                res.write(JSON.stringify({message: "Route not found"}));
                res.end();
            }
        })
    })
});

server.listen(PORT , ()=>{
    console.log(`Server is up and running at http://localhost:${PORT}`);
})
