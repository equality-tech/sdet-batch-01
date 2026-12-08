class Vehicle {

    #engine = 1000

    // getEngine() {
    //     return this.#engine;
    // }

    // setEngine(engine) {
    //     this.#engine = engine;
    // }

    get engine() {
        return this.#engine;
    }

    set engine(engine) {
        this.#engine = engine;
    }

}

let car = new Vehicle();
//console.log(car.getEngine());

console.log(car.engine);

car.engine = 100000
console.log(car.engine);

