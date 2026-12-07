class Vehicle{

    color = "red"
    tires = 4
    variant = "petrol"

    constructor(){        
    }

    details(){
        console.log(`color = ${this.color} tires = ${this.tires} variant = ${this.variant}`);        
    }

    moving(){
        console.log("vehicle is moving ");        
    }

}

//instance -> object
let car = new Vehicle();
car.moving();
car.details();

let car2 = new Vehicle();
car2.color = "yellow"
car2.moving();
car2.details();

console.log("---------------------------");

let auto = new Vehicle();
auto.moving();
auto.details();

console.log("---------------------------");

let bus = new Vehicle();
bus.moving();
bus.details();