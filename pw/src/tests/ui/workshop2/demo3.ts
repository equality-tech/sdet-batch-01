function outer(){
    let a = 0;
    return function inner(){
        let b = 0;
        console.log(` outer a = ${a} and inner b = ${b}`); 
        a++;
        b++;       
    }
}

let c1 = outer();
c1();
c1();
c1();
c1();