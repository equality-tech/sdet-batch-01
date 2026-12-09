class Parent {
    x = 10
    dispaly() {
        console.log("i am parent class dispaly method");
    }
}

class Child extends Parent {
    y = 20
    show() {
        console.log("i am child class show method ", this.x, this.y);
    }
}

let objP = new Parent();

let objC = new Child();
console.log(objC.x);
console.log(objC.y);
objC.show();
objC.dispaly();