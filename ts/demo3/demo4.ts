class Student{

    public name: string
    public age: number
    private rollNumber: number | undefined; //only within class thats it - no outside #
    protected course:string; //only in class/child classess thats it - no outside _

    constructor(name: string, age: number, rno:number, course:string){
        this.age = age;
        this.name = name;
        this.rollNumber = rno;
        this.course = course;
    }

    logStudentDetails(){
        console.log(`name is ${this.name} and age is ${this.age} and rollNum is ${this.rollNumber}`);        
    }

}

class Child extends Student{
    disp(){
        console.log(` ${this.course} `);        
    }
}

let st1 =  new Student("basheer", 30, 2132132, "sdet");

st1.logStudentDetails();