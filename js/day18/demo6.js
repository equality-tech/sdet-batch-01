class Vehicle{

    constructor(){
        console.log(" i am in constuctor");        
    }

    static testDrive(){
        console.log('this is test driving');        
    }

}

 let obj = new Vehicle();
 //obj.testDrive();
// obj.testDrive();

Vehicle.testDrive();