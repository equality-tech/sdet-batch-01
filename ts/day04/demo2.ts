function func1(){
    console.log("func1");    
}

function func2(){
    func1();
    console.log("func2");
}

func2();