type Person ={
    fname: string,
    lname: string,
    readonly age: number,
    isQA?: boolean,
    role?: 'sdet' | 'QA' | 'fuctionalQA'
}

let person : Person = {
    fname: "basheer",
    lname: "mohammad",
    age: 30,
    isQA: true,
    role: "sdet"
}

//person.age = 40;

console.log(person.role?.toUpperCase());



// let person : {
//     fname: string,
//     lname: string,
//     age: number,
//     isQA?: boolean
// } = {
//     fname: "basheer",
//     lname: "mohammad",
//     age: 30,
//     isQA: true
// }

// console.log(person);