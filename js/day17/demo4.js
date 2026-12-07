class Vehicle{

    //special method, which initializes the class variables

    // SyntaxError: A class may only have one constructor
    // constructor(){
    //     console.log("this is no param constructor");        
    // }

    model = "bs6"

    constructor(color, variant, tires = 4){
        this.color = color;
        this.tires = tires;
        this.variant = variant;
        this.engine = "1000cc"
    }

    //this -> current class instance
    details(){
        console.log(`color = ${this.color} tires = ${this.tires} variant = ${this.variant} engine = ${this.engine} model = ${this.model}`);        
    }

}

//creation of an obj is nothing but calling a contructor
//without contructor no one can create pobject
//all the object are independant from each other

//let objname=new ClassName(paramters);
let car = new Vehicle("black", "diesel");
car.details();

let car2 = new Vehicle("white", "petrol");
car2.details();

let auto = new Vehicle("yellow", "cng", 3);
auto.details();