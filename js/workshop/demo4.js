

function buyChicken(callback){
    setTimeout(()=>{
        console.log("buy chickn");
    callback();
    }, 1000);
}

function marinateChicken(callback){
    setTimeout(()=>{
        console.log("matinating chickn");
    callback();
    }, 2000)
}


function cookChicken(callback){
    setTimeout(() => {
        console.log("cooking chickn");
    callback();
    }, 5000);
}


function eatChicken(callback){
    setTimeout(()=>{
        console.log("eatcooking chickn");
    callback();
    }, 5000);
}

//call back hell - asynchronoues
buyChicken(()=>{
    marinateChicken(()=>{
        cookChicken(()=>{
            eatChicken(()=>{
                console.log("i am full, let me watch avengers dooms day");             
            });
        });
    });
});

console.log("i am wathing insta reels");
