class Parent {
  get value() {
    return 100;
  }
}

class Child extends Parent {
  get value() {
    return 10;
  }
  //super can be user here to access parent class get properties
  show() {
    console.log(this.value, super.value); // Outputs: 10 100
  }
}

let obj = new Child();
obj.show()
