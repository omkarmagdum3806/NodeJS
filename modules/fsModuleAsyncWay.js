const fs = require('fs');
const path = require('path');

const fileName = "dataFile2.txt";
const filePath = path.join(__dirname, fileName);

fs.writeFile(
    filePath,
    "This is Async type example",
    "utf-8",
    (err) => {
        if(err) console.log("Error : ",err);
        else console.log("Data written successfully");
    }
)

fs.readFile(
    filePath,
    "utf-8",
    (err, data) => {
        if(err) console.log("Error : ",err);
        else console.log(data);
        
    }
);

fs.appendFile(
    filePath,
    "\nI am appending data",
    "utf-8",
    (err) => {
        if(err) console.log("Error : ",err);
        else console.log("Data Updated successfully");
    }
)

// fs.unlink(
//     filePath,
//     (err) => {
//         if(err) console.log("Error : ",err);
//         else console.log("Data deleted successfully");
//     }
// )