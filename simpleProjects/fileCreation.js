import fs from "fs";
import path from "path";
import readline from "readline";

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

const fileCreate = () => {
    rl.question("Enter file name to create: ", (filename) => {
        rl.question("Enter content of your file: ", (content) => {
            fs.writeFile(`${filename}.txt`, content, (err) => {
                if(err){
                    console.log("Error writing to file: ",err);
                }
                else{
                    console.log(`${filename}.txt created successfully`);
                }
                rl.close();
            })
        })
    });
}

fileCreate();