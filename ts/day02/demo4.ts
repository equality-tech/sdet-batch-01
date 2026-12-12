class Parent{

}

class Child{

}

let p = new Parent();
let c = new Child();

console.log(p instanceof Parent);
console.log(c instanceof Child);

if(p instanceof Parent){
    console.log("yes this is parent class obj");    
}
