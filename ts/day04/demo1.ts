
abstract class ABClass {
    abstract message(): void;
}

class Imp1 extends ABClass {

    disp():void{
        console.log("this is disp of IMP1");        
    }

    message(): void {        
        console.log("implemented by Imp1.");
    }
}

class Imp2 extends ABClass {
    message(): void {
        console.log("implemented by Imp2.");
    }
}
