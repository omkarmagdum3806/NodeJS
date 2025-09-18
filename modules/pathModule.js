const path = require('path');

console.log("file name : "+ __filename);
console.log("directory name : "+ __dirname);

const filepath = path.join("folder", "myfolder", "data.txt");
console.log("filepath : "+ filepath);

const parseData = path.parse(filepath);
const resolvedPath = path.resolve(filepath);
const extName = path.extname(filepath);
const baseName = path.basename(filepath);
const dirName = path.dirname(filepath);

console.log({parseData, resolvedPath, extName, baseName, dirName});



