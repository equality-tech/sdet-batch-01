class Parent {
    x = 100
    dispaly() {
        console.log("i am parent class dispaly method");
    }
}

class ChildOne extends Parent {
    y = 20
    show() {
        console.log("i am child class one show method ", this.x, this.y);
    }
}

class ChildTwo extends Parent {
    z = 30
    print() {
        console.log("i am child class two print method ", this.x, this.z);
    }
}

//let objP = new Parent();

let objC1 = new ChildOne();
objC1.dispaly();
objC1.show();

console.log("--------------------------");

let objC2 = new ChildTwo();
objC2.print();
objC2.dispaly();
