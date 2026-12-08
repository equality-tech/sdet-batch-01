class Car {
  // 1. Memory for "1000cc" is allocated right here, once.
  static engine = "1000cc"; 
}

// Even without `new Car()`, Car.engine already exists in memory.
console.log(Car.engine); 