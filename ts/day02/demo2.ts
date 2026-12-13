// function add(a: number, b: number): void {
//     console.log(a + b);
// }

//function funName(param): retutn type
// function add(a: number, b: number) : number{
//     return a + b;
// }
// console.log(add(10, 20));

// function add (a: number, b: number = 0, c?: number){
//     if(c == undefined)
//         console.log(a+b);    
//     else
//         console.log(a+b+c);    
// }

// add(10)
// add(10, 20, 30)

// function func (a: number|string, b: number = 0, c?: number, d?:any){
// }

// function sumOf(...x:number[]){
//     console.log(x);
// }

// sumOf(1);
// sumOf(1, 2);
// sumOf(1, 2, 3);

// function logFail(): never {
//     throw new Error("this is always throws error");
// }

// try {
//     logFail();    
// } catch (error) {
//   console.log("hanlded...!");
// }

let a : any = 1;

try {
    console.log(a.toUpperCase());    
} catch (error) {
    
}

let u : unknown = 1;
if(typeof u=== "string")
    console.log(u.toUpperCase());
else
    console.log(u);
