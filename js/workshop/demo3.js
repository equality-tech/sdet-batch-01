

function buyChicken(callback){
    console.log("buy chickn");
    callback();
}

function marinateChicken(callback){
    console.log("matinating chickn");
    callback();
}


function cookChicken(callback){
    console.log("cooking chickn");
    callback();
}


function eatChicken(callback){
    console.log("eatcooking chickn");
    callback();
}

//call back hell - synchronoues
buyChicken(()=>{
    marinateChicken(()=>{
        cookChicken(()=>{
            eatChicken(()=>{
                console.log("i am full, let me watch avengers dooms day");             
            });
        });
    });
});