import readline from "readline";

import fs from "fs";
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

const createFile=()=>{
rl.question("Enter the file name : " , (filename)=>{
    rl.question("Enter the content : " , (content)=>{
        fs.writeFile(`${filename}.txt` , content , (error)=>{
            if(error){
                console.log("Something went wrong , Try again  " )
            }
            else {
                console.log(`\n File ${filename}.txt created successfully`);
            }
            rl.close();
        })
    })
})
}
createFile();