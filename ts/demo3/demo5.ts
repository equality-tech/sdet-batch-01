class StaticDemo {

    public static x: number = 10;

    static {
        console.log("this wll be exe before constuctor");
    }

    constructor() {
        console.log('i am a constructor');
    }

    static display() {
        console.log(`this is disp method`);
    }

}

let sd = new StaticDemo();
//sd.display()

StaticDemo.display();