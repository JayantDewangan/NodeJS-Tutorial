import http from 'http'
import dotenv from 'dotenv'
dotenv.config()
const PORT = process.env.PORT || 8000
import fs from 'fs/promises'  // provides promise-based methods that work naturally with async/await
// const fs = require('fs')  if we are using commonJs modules.
import url from 'url'
import path from 'path'

// GET CURRENT PATH : 
// in common js module, these are not present if you are using ES modules5
// __filename : variable present in commonJS used to get the filename
// __dirname : variable present in ES modules used to get the directory name.

// but if we want to get path in ES module then we can, like this : 
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__filename)
console.log(__dirname)


const server = http.createServer(async(req, res)=>{
    try {
        if(req.method === 'GET'){
            let filepath;
            if(req.url === '/'){
                filepath = path.join(__dirname, 'public', 'index.html');
            }
            else if(req.url === '/about'){
                filepath = path.join(__dirname, 'public', 'about.html');
            }
            else{
                filepath = path.join(__dirname, 'public', 'notFound.html');
            }
            const data = await fs.readFile(filepath, 'utf-8');
            res.setHeader('content-type', 'text/html');
            res.write(data);
            res.end();
        }
        else{
            throw new Error('Method not allowed');
        }
    } catch (error) {
        res.writeHead(500, { 'content-type' : 'text/plain' });
        res.end('Server Error');
    }
})

server.listen(PORT, ()=>{
    console.log(`Server running on port : ${PORT}`)
})