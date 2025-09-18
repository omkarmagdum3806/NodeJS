const fs = require('fs');
const path = require('path');

const fileName = "dataFile1.txt";
const filePath = path.join(__dirname, fileName);

const writeFile = fs.writeFileSync(
    filePath,
    "This is a data file",
    "utf-8"
);
console.log(writeFile);

const readFile = fs.readFileSync(filePath, "utf-8");
console.log(readFile);

const appendFile = fs.appendFileSync(
    filePath,
    "\nI am going to append data",
    "utf-8"
);
console.log(appendFile);

// const deleteFile = fs.unlinkSync(filePath);
// console.log(deleteFile);



