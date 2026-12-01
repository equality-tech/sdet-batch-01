let a = [1 , 2, 3, 5, 6,9,11,5]

// let b = a;
// console.log(b);

// let [c] = a;
// console.log(c);

//array destructuring
let [x, y, z, ...r] = a;

console.log(x, y, z);
console.log(r);
