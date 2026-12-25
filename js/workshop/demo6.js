console.log("buy chicken");

//macro task
setTimeout(() => {
   console.log("cooking chickn1 via settimout");    
}, 0);

setTimeout(() => {
   console.log("cooking chickn2 via settimout");    
}, 0);

//microtask
//promises
Promise.resolve("chicken1 is done").then((res)=>{
    console.log(res);
});

Promise.resolve("chicken2 is done").then((res)=>{
    console.log(res);
});

console.log("i can watch insta reels");