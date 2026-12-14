class Animal {
    makeSound() {
        console.log("this is original");
    }
}

class Dog extends Animal {
    override makeSound(): void {
        console.log("this is overrdien");
    }
}

class Srini {

    makeSound(...a:number[]){
    }

    // makeSound(a:string): void;
    // makeSound(a:string, b:string): void;
    // makeSound() {
    //     console.log("this is srini");
    // }
}

let d = new Dog();
d.makeSound();

let a = new Animal();
a.makeSound();

let s = new Srini();
s.makeSound();