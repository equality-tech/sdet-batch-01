class Parent{
    #age=10
    name = "basheer"
    show(){
        console.log("parent class show");        
    }
}


class Child extends Parent{
    show(){
        console.log("child class displ");        
    }
    print(){
        this.show();
        super.show();
    }
}

let obj = new Child();
obj.print();