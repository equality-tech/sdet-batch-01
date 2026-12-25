console.log("buy chicken...!");

// setTimeout(() => {
//    console.log("cooking chickn via settimout");    
// }, 0);

const p = new Promise((resolve, reject)=>{
    //resolve({name: "baheeer", status:"suceess"});
    reject({name: "baheeer", status:"fail"});
});

p.then((op)=>{
    console.log("this is after resolving an promise " + JSON.stringify(op));
}).catch((err)=>{
    console.log("i have handled " + JSON.stringify(err));
}).finally(()=>{
    console.log("i am always exe");    
});

console.log("i can watch insta reels");

