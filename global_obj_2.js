// // when an execution context is created the global object which is window
// // object is created
// // this in global memory space is equal to that window object

// // var a = 2;

// // console.log(window.a)
// var fname = "alex"

// let ninja = {
//     fname:"yoshi",
//     skills:"assasination",
//     getName(){
//         console.log(this.fname)
//         // here we didn't give this context so it will point to this 
//     }
// }

// const ninjaName = ninja.getName

// ninjaName()



var age = 2

function print(){
    console.log(this.age)
}
print()
