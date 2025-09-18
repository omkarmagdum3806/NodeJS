const fs = require('fs');
const path = require('path');

const fileName = "dataFile3.txt";
const filePath = path.join(__dirname, fileName);

fs.promises.writeFile(
    filePath,
    "This is done using promises",
    "utf-8"
)
.then(console.log("File created successfully"))
.catch((err) => console.log("Error : ",err));

fs.promises.readFile(filePath, "utf-8")
.then((data) => console.log(data))
.catch((err) => console.log("Error : ",err));

fs.promises.appendFile(
    filePath,
    "\nThis is appended line",
    "utf-8"
)
.then(console.log("File updated successfully"))
.catch((err) => console.log("Error : ",err));

// fs.promises.unlink(filePath)
// .then(console.log("File deleted successfully"))
// .catch((err) => console.log("Error : ",err));