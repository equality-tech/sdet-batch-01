class Parent {
    constructor(age, name) {
        this.age = age;
        this.name = name;
        console.log("parent class constructor ", age, name);
    }
}

class ChildClass extends Parent {

    //we use super keyword here, to call parent class constructor .i.e to initialze the parent class var .ie to parent class memory allocation
    constructor(age, name, profession) {
        super(age, name);
        this.profession = profession;
        console.log("child class constructor ", this.profession, this.age, this.name);
    }

}

//let p = new Parent();
let cc = new ChildClass(50, "basheer", "sdet");