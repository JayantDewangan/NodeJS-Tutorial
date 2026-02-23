function generateRandomNumber(){
    return Math.floor(Math.random() * 100) + 1;
}

function celciusToFahrenheit(celcius){
    return (celcius * 9) / 5 + 32;
}

// exporting this function (according to Commonjs - default module system in Node.js)

// default export : 
// module.exports = generateRandomNumber // no parenthesis

// multiple exports : 
module.exports = {
    generateRandomNumber,
    celciusToFahrenheit
}


