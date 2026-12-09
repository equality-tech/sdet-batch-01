class Vehicle {

    tires = 4
    seats = 6
    mirrors = 2
    ac = true

    moving(){

    }

}


//inheritance
class Car extends Vehicle{
    engine = 1000

    reverseCar(){

    }

}

let baleno = new Car();

class Bus extends Vehicle{
    engine = 8000
    heavyDrive(){

    }
}

let tataBus=new Bus()
