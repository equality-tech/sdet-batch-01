const person = {
    fname: "basheer",
    lname: "mohammad",
    address: {

    },
    languages: [],
    fullName: function () {
        return this.fname + " " + this.lname;
    }
}

console.log(person);
console.log(person.fullName());

console.log("======================");

let mp = new Map();
mp.set('fname', "basheer");
mp.set('lname', "mohammad");
console.log(mp);

console.log("======================");

class Animal {
    constructor() {
        console.log("this is animal con");
    }
}

let dog = new Animal();