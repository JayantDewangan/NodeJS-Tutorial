import os from 'os';

// userInfo()
console.log(os.userInfo());
console.log(os.userInfo().username); // KIIT0001

// totalmem()
console.log(os.totalmem());  // 16874135552 : in Bytes

// freemem()
console.log(os.freemem());  // 4237905920 : in Bytes

// cpus()
console.log(os.cpus());