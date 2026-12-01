function add(){    
    for (let index = 0; index < arguments.length; index++) {
        console.log(arguments[index]);         
    }    
}


// ... spread operator?

//rest parameter
function add(a, b, ...x){
    console.log(a,b,  x);         
    // for (let index = 0; index < x.length; index++) {
    //     console.log(x[index]);        
    // }
}

add(1)
add(1, 2)
add(1, 2, 3)
add(1, 2, 3, 4)