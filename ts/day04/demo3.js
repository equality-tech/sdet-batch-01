
//higher order function
function greet(callback) {
    console.log("this is greet");
    callback();
}

//higher order function
function dummy(){
    return function retFun(){

    }
}

//call back funtion (details)
greet(function details() {
    console.log("hellow basheer");
});