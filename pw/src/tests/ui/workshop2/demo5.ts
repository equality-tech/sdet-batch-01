//import { readFileSync, writeFileSync, appendFileSync, copyFileSync, mkdirSync, existsSync, renameSync, rmSync} from "node:fs";

// const data  = readFileSync("./src/tests/ui/workshop2/sample.txt", "utf-8");
// console.log(data);

// csv file and excel file
// const data  = readFileSync("./src/tests/ui/workshop2/mydata.csv", "utf-8");
// console.log(data);

//writeFileSync("./src/tests/ui/workshop2/dummy.txt", "this is written by nodejs");
//appendFileSync("./src/tests/ui/workshop2/dummy.txt", "\nthis is written by nodejs\njdslajdklsa\njskladjklsajdkljdlk");

//copyFileSync("./src/tests/ui/workshop2/dummy.txt", "./src/tests/ui/workshop2/dummyCopy.txt");

//mkdirSync("./src/tests/ui/workshop2/demofolder/childfolder", {recursive: true});

//console.log(existsSync("./src/tests/ui/workshop2/dummy1.txt"))

//renameSync("./src/tests/ui/workshop2/dummy.txt", "./src/tests/ui/workshop2/good.txt");

//rmSync("./src/tests/ui/workshop2/good.txt");

// import { readFile } from "node:fs";

// readFile("./src/tests/ui/workshop2/dummyCopy.txt", "utf-8", (err, data) => {
//     if (err) throw err;
//     console.log(data);
// });

// function readTheFile(path: string) {
//     return new Promise((resolve, reject) => {
//         readFile(path, "utf-8",(err, data) => {
//             if(!err){
//                 resolve(data);
//             }else{
//                 reject(err)
//             }
//         });
//     });
// }

// const data = await readTheFile("./src/tests/ui/workshop2/dummyCopy.txt");
// console.log(data);

//import { readFile } from "fs/promises";
// const data = await readFile("./src/tests/ui/workshop2/dummyCopy.txt", "utf-8");
// console.log(data);

// import * as fileModule from "fs/promises";

// const data = await fileModule.readFile("./src/tests/ui/workshop2/dummyCopy.txt", "utf-8");
// console.log(data);

//import * as fileModule from "fs/promises";
//const data = await fileModule.readFile("./src/tests/ui/workshop2/dummyCopy.txt", "utf-8");
//console.log(data);