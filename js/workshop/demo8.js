console.log("buy chicken...!");

// function waitForTimeout() {
//     let a =  new Promise((resolve, reject) => {
//         resolve({name: "baheeer", status:"suceess"});
//     });
//     return a;
// }

function waitForTimeout() {
    return new Promise((resolve, reject) => {
        resolve({name: "baheeer", status:"suceess"});
    });
}

waitForTimeout().then((op) => {
    console.log("this is after resolving an promise " + JSON.stringify(op));
}).catch((err) => {
    console.log("i have handled " + JSON.stringify(err));
}).finally(() => {
    console.log("i am always exe");
});

console.log("i can watch insta reels");

