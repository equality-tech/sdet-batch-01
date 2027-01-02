//import {fname, lang, profession, age} from './myData.json';
//console.log(fname, lang, profession);

//import * as testData from './myData.json'
//console.log(testData.address.current);

// import testData from './myData.json'

// for (const data of testData) {
//     console.log(data);    
// }
//console.log(testData);

// let mp = new Map();
// mp.set("f", "bash");
// console.log(mp);

const person1 = {
  fname: 'basheer',
  lname: 'mohammad',
  age: undefined,
  id: Math.random(),
  phone: null,
  profession: 'sdet',
  lang: [ 'eng', 'tel', 'hindi' ],
  address: {
    permant: { city: 'hyd', zip: 500008 },
    current: { city: 'helhi', zip: 500088 }
  },
  fullName: function fullname(){
    return this.fname +  this.lang
  }
}

const js = JSON.stringify(person1);
console.log(js);

const jp = JSON.parse(js);
console.log(jp);