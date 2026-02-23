// It provides cryptographic functionality and we can do things like hashes that is hash passwords, we can create random hexadecimal strings, we can encrypt and decrypt data...etc

// Hashing is a one way function : input -> fixed length output. Cannot be reversed to get the original input. Used for password storage, integrity checks, digital signatures.

// Encryption is a two way process : plaintext -> ciphertext(with a key) and ciphertext -> plaintext(with the same or another key). Requires a key and often an IV to decrypt. Use for data protection and secure communication.

// hashing is for verification, encryption is for confidentiality

import crypto from 'crypto';

// createHash() : initializes a hash object with the chosen algorithm
const hash = crypto.createHash('sha256');
// update() : feeds data into the hash
hash.update('password1234');
// digest() : finalizes the hash and returns it in the chosen fromat(hex here)
console.log(hash.digest('hex'));


// randomBytes()
crypto.randomBytes(16, (err, buf)=>{
    if(err) throw err;
    console.log(buf.toString('hex'));
})


// encrypting and decrypting : 
// createCipheriv & createDecipheriv : 
 
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

// ENCRYPT : createCipheriv -> update -> final
const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Hello, this is a secret message', 'utf-8', 'hex');
encrypted += cipher.final('hex');
console.log('Encrypted: ',encrypted);

// DECRYPT : createDecipheriv -> update -> final
const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf-8');
decrypted += decipher.final('utf-8');
console.log('Decrypted: ',decrypted);