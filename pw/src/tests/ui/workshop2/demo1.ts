const p1 =  new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('this is p1 in 2 sec')
    }, 2000);
});

const p2 =  new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject('this is p2 in 1 sec')
    }, 1000);
});

const p3 =  new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('this is p3 in 3 sec')
    }, 3000);
});

//all or nothing
const res = await Promise.all([p1, p2, p3]);
console.log(res);

//run everything, report all outcomes
// const res = await Promise.race([p1, p2, p3]);
// console.log(res);

//fastst wins
//const res = await Promise.any([p1, p2, p3]);
//console.log(res);

// const res = await Promise.allSettled([p1, p2, p3]);
// console.log(res);