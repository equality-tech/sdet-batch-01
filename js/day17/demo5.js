class Vehicle {

    model = "bs6"

    constructor(color, variant, tires = 4) {
        this.color = color;
        this.tires = tires;
        this.variant = variant;
        this.engine = "1000cc"
    }

    // moving() {
    //     console.log(`default moving method`);
    // }

    moving(speed = 0) {
        console.log(`color = ${this.color} speed = ${speed}`);
    }

}

let car = new Vehicle("black", "diesel");

car.moving(10);
car.moving(5);
car.color = "yellow"
car.moving();
car.moving(100);