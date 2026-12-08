class Vehicle{

    static color = "Red"
    tires = 4

    constructor(){
        this.engine = "1000c";
    }

    details(){
        console.log(Vehicle.color, this.tires);        
    }

}

let obj1= new Vehicle();
obj1.details();

Vehicle.color = "black"
obj1.tires = 5;

obj1.details();
let obj2= new Vehicle();
obj2.details();

//all the object of a class are independant from each other
//i.e changing a class propery via an object does not reflect other object

//anything you declare as static, that will be a common memory location for all the objects
//i.e if one object change its value, then it will reflect on other objects as well. 

// let car1 = new Vehicle();
// console.log(Vehicle.color);

// Vehicle.color = "blue";
// console.log(Vehicle.color);

// console.log("------------------");

// let car2 = new Vehicle();
// console.log(Vehicle.color);
