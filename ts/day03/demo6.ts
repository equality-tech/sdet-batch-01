abstract class Animal{

    abstract makeSound(): void;   

    doSomething(){
        console.log("dasklsakd;sla");        
    }
    
    add(x:number, y: number):number{
        return x+y;
    }

}

//Non-abstract class 'Dog' does not implement inherited abstract member makeSound from class 'Animal'.
class Dog extends Animal{

    //Abstract methods can only appear within an abstract class.ts(1244)
    //abstract asdsad(): void;   

    behaveDog(){

    }

    makeSound(): void {
        console.log('i am dog, barking');        
    }
}

class Cat extends Animal{

    behaveCat(){

    }

    makeSound(): void {
        console.log('i am cat, meowiinng');        
    }
}

// let c=new Cat();
// c.makeSound();
// c.doSomething();

// console.log(c.add(9,8));


// let d = new Dog();
// d.makeSound();
// d.doSomething();
// console.log(d.add(1, 3));

let a = [new Dog(), new Cat()];
for(let obj of a){
    obj.makeSound();
}