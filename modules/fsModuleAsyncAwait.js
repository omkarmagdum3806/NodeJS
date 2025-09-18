const fs = require('fs');
const path = require('path');

const fileName = "dataFile4.txt";
const filePath = path.join(__dirname, fileName);

// const readFolder = async () => {
//     try{
//         const res = await fs.promises.readdir(__dirname);
//         console.log(res);
        
//     }
//     catch(err){
//         console.log("Error : ",err);
        
//     }
// }
// readFolder();

const writeFileExample = async () => {
    try{
        await fs.promises.writeFile(
            filePath,
            "This is async await example",
            "utf-8"
        )
        console.log("File created successfully");
        
    }
    catch(err){
        console.log("Error : ",err);
    }
}
writeFileExample();

const readFileExample = async () => {
    try{
        const data = await fs.promises.readFile(filePath, "utf-8");
        console.log(data);
        
    }catch(err){
        console.log("Error : ",err);
    }
}
readFileExample();

const appendFileExample = async () => {
    try{
        await fs.promises.appendFile(
            filePath,
            "\nI am appending data",
            "utf-8"
        )
        console.log("File updated successfully");
        
    }
    catch(err){
        console.log("Error : ",err);
    }
}
appendFileExample();

// const deleteFileExample = async () => {
//     try{
//         await fs.promises.unlink(filePath);
//         console.log("File deleted successfully");
//     }
//     catch(err){
//         console.log("Error : ",err);
//     }
// }
// deleteFileExample();