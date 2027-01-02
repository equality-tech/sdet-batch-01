const original = {
    fname: "basheer",
    address:{
        city: "hyd"
    }
}

// const dup = original;
// dup.fname = "krishna"
// console.log(original);

// let a = 10;
// let b = a;
// b=100;
// console.log(a);

//shallow copy
// const dup = { ... original};
// dup.fname = "krishna"
// dup.address.city = "delhi"
// console.log(original);

//deep copying
//const dup = structuredClone(original);

//deep copying
const dup = JSON.parse(JSON.stringify(original));

dup.fname = "krishna"
dup.address.city = "delhi"

console.log(original);