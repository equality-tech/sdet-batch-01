function verifyAge(age){
    if(age<=0){
        throw new Error('invalid age');
    }else if(age<=17){
        throw new Error("minor.......!");             
    }else{
        console.log("major......!");        
    }
}

console.log("prog started......!");

try {
    verifyAge(0);    
} catch (error) {
    console.log("there is some age issue " + error);    
}


console.log("prog ended......!");