// function a(){
//     let v = 32;
//     function b(){
//         let g = 23
//         console.log(v)
//     }
//     b()
// }

// a()


// settimeout

// function run(){
   
//    for(let i=1; i<=3; i++){
//     setTimeout(function(){
//         console.log(i)
//     },i* 1000)
//    }
// }

// run()


// UNDER THE HOOD 

// {
//     let i = 1;
//     setTimeout(() => {
//         console.log(i)
//     }, 1000);
// }
// {
//     let i = 2;
//     setTimeout(() => {
//         console.log(i)
//     }, 2000);
// }
// {
//     let i = 3;
//     setTimeout(() => {
//         console.log(i)
//     }, 3000);
// }




// {
//     var i = 1;
//     setTimeout(() => {
//         console.log(i)
//     }, 1000);
// }
// {
//     var i = 2;
//     setTimeout(() => {
//         console.log(i)
//     }, 2000);
// }
// {
//     var i = 3;
//     setTimeout(() => {
//         console.log(i)
//     }, 3000);
// }

// since var is function scope so it is 

// var i;
// i = 1;
// setTimeout(() => console.log(i), 1000);

// i = 2;
// setTimeout(() => console.log(i), 2000);

// i = 3;
// setTimeout(() => console.log(i), 3000);

// In summary:

// let → creates a new variable each iteration → each closure keeps its own value.

// var → same variable reused → all closures share one reference.
 
// one more solution 


// function run(){
//    for(var i=1; i<=3; i++){
//    function c(i){
//     setTimeout(function(){
//         console.log(i)
//     },i* 1000)
//    }
//    c(i)
//    }
// }

// run()
