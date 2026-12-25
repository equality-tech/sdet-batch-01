/**
 * @returns {Promise<void>}
 */
function buyChicken() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("buy chickn");
            resolve();
        }, 1000);
    });
}

/**
 * @returns {Promise<void>}
 */
function marinateChicken() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("matinating chickn");
            resolve();
        }, 2000)
    });
}

/**
 * @returns {Promise<void>}
 */
function cookChicken() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("cooking chickn");
            reject();
        }, 5000);
    });
}

/**
 * @returns {Promise<void>}
 */
function eatChicken() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("eat cooking chickn");
            resolve();
        }, 5000);
    });
}


async function myDialyRounine() {
    try {
        await buyChicken();
        await marinateChicken();
        await cookChicken();
        await eatChicken();
    } catch (error) {
    } finally {
    }
}

myDialyRounine();
console.log("i am watching REELS");

// buyChicken().then(marinateChicken).then(cookChicken).then(eatChicken).then(()=>{
//     console.log("i am sleeping now");
// });

// buyChicken(()=>{
//     marinateChicken(()=>{
//         cookChicken(()=>{
//             eatChicken(()=>{
//                 console.log("i am full, let me watch avengers dooms day");             
//             });
//         });
//     });
// });

console.log("i am wathcing insta reels");
