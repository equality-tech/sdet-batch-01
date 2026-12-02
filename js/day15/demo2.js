function detail({name, address, ...remaining}){
    console.log(name, address, remaining);
}

let countryOf="india"

let person = {   
    fullname: "basheer mohammad",
    name: "basheer",
    age: 30,
    isSDET: true,
    middlename: null,
    phone: undefined,
    country: countryOf,
    progLang: ["java", "javascript", "python"],
    address: {
        city: "hyderabad",
        zip: 500018
    },
    greet: ()=>{
        return 'hellow how are you';
    }
}

detail(person);
detail({name:"basheer"});

// let age = person.age;
// let fullname = person.name;
// let address = person.address;

// let {age, fullname, address, ...remaining } = person;

// console.log(age);
// console.log(fullname);
// console.log(address);

// console.log(remaining);


//console.log(person.address.planet?.solar);

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));

// console.log(person.address.city);
// console.log(person["address"].city);
// console.log(person["address"]["city"]);

// person["isMajor"] = true;

// console.log(person);

// let animal = {

// }

// animal["name"] = "tiger";

// console.log(animal);

// console.log("hassPort" in person);

// console.log("name" in person);
// console.log("address" in person);

// console.log(Object.hasOwn(person, "hassPassport"));
// console.log(Object.hasOwn(person, "name"));
// console.log(Object.hasOwn(person, "address"));

//let human = person;
//let human = {...person};

//human.age = 500;

// console.log(person);
// console.log(human);

//console.log(person);


//console.log(person);

//person.phone = 9454654654
//delete person.address;

//console.log(person);


//console.log(person["age"]);
//console.log(person["full name"]);

//console.log(person.full name);


// console.log(person.age);
// console.log(person.name);
// console.log(person.address);
// console.log(person.greet());

// console.log(person.gender);


// console.log(person);
// console.log(typeof person);
