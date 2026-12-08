class Vehicle{

    moving(){
        this.#pumping();
        console.log('vehicle is moving.....!');       
    }

    //private method
    #pumping(){
        console.log('fuel is pumping.....!');       
    }

}

let car = new Vehicle();
//car.pumping();
car.moving()