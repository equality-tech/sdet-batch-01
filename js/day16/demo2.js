// ReferenceError: b is not defined
// var a=5;
// var c = a + b;
// console.log(x);

//TypeError: i.toUpperCase is not a function
// var i = 2133;
// console.log(i.toUpperCase());

//RangeError: toPrecision() argument must be between 1 and 100
//var i = 1;
//console.log(i.toPrecision(50000));

//SyntaxError: Invalid or unexpected token
//console.log(eval("'2+2"));

//try
//catch
//finally
//throw

console.log("prog started");

try {
    //console.log(eval("'2+2"));
    var i = 1;
    console.log(i.toPrecision(50000));
    console.log("this is after exception");
} catch (error) {
    if(error instanceof SyntaxError)
        console.log("i have handled the SyntaxError error " + error);    
    else if (error instanceof RangeError)
        console.log("i have handled the RangeError error " + error);    
    else
        console.log("its generic error " + error);        
}

console.log("prog eneded");