
// const marks = [3,220,888,421] 

// find the maximum marks 

// function findMax(marks){
//     let max = 0; // acc
//     for(const elem of marks){
//         if(elem > max){
//             max = elem // curr
//         }
//     }
//     return max
// }

// console.log(findMax(marks))




// ---------------------------

// Reduce higher order method takes list and returns a 
// single value - and this is what we want in our case

// const reducedValue = marks.reduce((acc, curr)=>{
//     // if the accumelator is not provided it will assume
//     // the very first element as an accumelator
//     if(curr > acc){
//         acc = curr // curr
//     }
//     return acc;
// },0)






// ---------------------------



// or 

// const marks = [3,220,888,421] 

// const reducedValue = marks.reduce((acc, curr) => {
//     return curr > acc ? curr : acc;
//   })

// console.log(reducedValue)

// .reduce() → goes through the array.

// Keeps comparing current value (curr) with the accumulated max (acc).

// Returns the largest value at the end.











// {26:2, 75:1, 50:1}

// we have to return an object having all unique ages as keys
// the property of the keys would be the sum of the keys how many time they occured


// const users = [
//   { firstName: "akshay", lastName: "saini", age: 26 },
//   { firstName: "donald", lastName: "trump", age: 75 },
//   { firstName: "elon", lastName: "musk", age: 50 },
//   { firstName: "deepika", lastName: "padukone", age: 26 }
// ];

// function returnObj(arr){
//     let obj = {};
//     for(let i = 0; i<arr.length; i++){
//        if(obj[arr[i]["age"]]){
//         obj[arr[i]["age"]] =  ++obj[arr[i]["age"]]
//        }
//        else{
//         obj[arr[i]["age"]] = 1
//        }
//     }
//     return obj
// }

// const result = returnObj(users)
// console.log(result)

// ___THIS AND WINDOW OBJECT___

// This is binded with window object
// console.log(window)
// console.log(this)

// var and functions declared will be stored in
// window object
// var a = 2
// function b(){

// }
// in non-strict mode
// when we say this is binded to window object
// it means this has the same context as window



// function b(){
//   console.log(this)
// }

// b() // this is what called this method "b"
// // b is a function that is attached in window
// // object so in fact it is window.b

// window.b() // now this is is binded to window object


// "use strict";

// function b() {
//   console.log(this);
// }

// b(); 
// window.b();

// In strict mode, this inside a plain function call (b()) is undefined.
// But when the same function is called as a property of an object (window.b()), this refers to that object (window).


// let name = "alester" // not in window obj

// const person = {
//   name:"Sami",
//   sayName(){
//     console.log("name is", this.name)
//   }
// }
// var func =  person.sayName
// func()


// lexical env

// local memory plus its parent lexcial environment
//lexcial env builds scope chaining 

//illegal shadow

// when the variable that is shadowing exploits the 

// Closures --> Function bundled with another parent
// forms closure

function outter(){
  var a = 3;
  function inner(){
    console.log(a)
  }
  return inner;
}

const returnedFunc = outter()
returnedFunc()