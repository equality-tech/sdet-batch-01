abstract class Peson1{
    
    x=10;

    constructor(){

    }

    abstract details():void;

    
    message():void{   
        console.log("jkladjklsad");             
    }

}

class Basheer extends Peson1{
    override details(): void {
        
    }
}

//let p1 = new Peson1();

interface Peson2{
    
   // x:string = "sadsad";

    //  constructor(){

    // }


    details():void;

    // message():void{   
    //     console.log("jkladjklsad");             
    // }

}

//** abstract vs interface