// function modify(x){
//     x=100;
// }

// let a = 20;
// modify(a);
// console.log(a);


function modify(...a){
    a[0] = 1000;
}

let x = [1, 3]
modify(x)
console.log(x);
