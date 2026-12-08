class Vehicle {
    
    //private variable
    #engine = "1000cc"
    color = "red"

    //protected
    _name="ashdsajkd"

    moving(){
        console.log(`car is moving with engine as ${this.#engine}`);        
    }

}

let car = new Vehicle();

car.moving();

car.abc = "10cc"
car.abc = true
console.log(car.abc);


