// export class BasePage{
//     constructor(){
//         console.log("base page");        
//     }
// }

// export default class Util{
//     constructor(){
//         console.log("Util page");        
//     }
// }

// export function func1(){
//     console.log("this is func1");    
// }

// export let val:string = "basheeer";

class BasePage {
    constructor() {
        console.log("base page");
    }
}

class Util {
    constructor() {
        console.log("Util page");
    }
}

function func1() {
    console.log("this is func1");
}

let val: string = "basheeer";

export { BasePage, func1, val };
export default { Util };