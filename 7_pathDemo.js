import path, { dirname } from 'path';
import url from 'url';

const filePath = url.fileURLToPath(import.meta.url);
console.log(filePath); 
// OUTPUT : C:\Users\KIIT0001\OneDrive\Desktop\NodeJs\pathDemo.js

const dirPath = path.dirname(filePath);
console.log(dirPath);
// OUTPUT : C:\Users\KIIT0001\OneDrive\Desktop\NodeJs


// Some utilities(functions) of path library : 

// 1. basename()
console.log(path.basename(filePath));  // pathDemo.js

// 2. dirname()
console.log(path.dirname(filePath)); 

// 3. extname()
console.log(path.extname(filePath));  // .js

// 4. parse()
console.log(path.parse(filePath)); 
// OUTPUT : {
//   root: 'C:\\',
//   dir: 'C:\\Users\\KIIT0001\\OneDrive\\Desktop\\NodeJs',
//   base: 'pathDemo.js',
//   ext: '.js',
//   name: 'pathDemo'
// }

// 5. join()
const filePath2 = path.join(dirPath, 'dir1', 'dir2', 'test.txt');
console.log(filePath2); // C:\Users\KIIT0001\OneDrive\Desktop\NodeJs\dir1\dir2\test.txt


// 6. resolve() : same as join(), they can be used interchangably
const filePath3 = path.resolve(dirPath, 'dir1', 'dir2', 'test.txt');
console.log(filePath3);