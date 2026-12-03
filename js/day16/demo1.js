let person = Object.freeze({   
    fullname: "basheer mohammad",
    name: "basheer",
    age: 30,
    isSDET: true,
    middlename: null,
    phone: undefined,
    progLang: ["java", "javascript", "python"],
    address: {
        city: "hyderabad",
        zip: 500018
    }
});

//person.name="sadjksajdklsajd"
person.address.city = "sajkldjsakldjklsdakljskladjklasjdl"
console.log(person);

// function display({name, age, ...remaining}, a){
//     //let {name, age} = obj;
//     console.log(name, age, a);    
// }

// display(person, 10);

// function modify(obj){
//     //console.log(obj);
//     obj.name = "jdskladjklsajdklsajdkls"
// }

// console.log(person);
// modify(person);
// console.log(person);