let arr = [1, 2, 1, 2, 2, 4, 3, 3];
//let output = [...new Set(arr)]

let set = new Set([1,1,2,3,4,3,5])
console.log(set);

let output = new Array(...new Set(arr))
console.log(output);
