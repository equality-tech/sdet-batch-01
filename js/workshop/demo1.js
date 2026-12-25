// function add(a,  b){
//     console.log(a+b);    
// }

function add(a,  b){
    return a+b;    
}

add = (a,  b) => a+b;

add = (a,  b) => {
    console.log(a+b);    
}

//calculate(add, 1, 2);
// calculate(function add(a,  b){
//     console.log(a+b);    
// }, 1, 2)
// ;

function calculate(p, q, c, callback){
    console.log("this before calling " + c);
    callback(p, q);
    console.log("this after calling " + c);
}

calculate(11, 22, 33, (x,  y) => {
    console.log(x+y);    
});


calculate(11, 22, 33, (x,  y) => {
    console.log(x*y);    
});

calculate(11, 22, 33, (x,  y) => {
    console.log(x-y);    
});
