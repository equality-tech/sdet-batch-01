class Vehicle{

    #engine

    constructor(color, engine){
        this.color = color
        this.#engine = engine
    }

    moving(){
        console.log(`car is moving with engine as ${this.#engine}`);  
    }

}

let car = new Vehicle("red", 1200);

console.log(car.color);
car.moving()

let car1 = new Vehicle("yellow", 1000);
console.log(car1.color);
car1.moving()