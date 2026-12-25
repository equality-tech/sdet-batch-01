function buyChicken(){
    console.log("buy chicken");
}

// function cookChicken(){
//     const start = Date.now();
//     while(Date.now() - start < 30000){
//         //console.log("cooking the chicken");
//     }
//     console.log("chicken is ready");    
// }

function cookChicken(callback){
    setTimeout(()=>{
        console.log("chicken is ready"); 
        callback();        
    },
         3000);
}

function eatChicken(){
    setTimeout(()=>{console.log("eating the chicken");    }, 2000);
}

function instaReels(){
    console.log("watching insta reels");    
}

buyChicken();
cookChicken(eatChicken);
instaReels();
console.log("i am bored");
console.log("i am sleep");
