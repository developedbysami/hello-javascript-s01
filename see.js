
// function counter(){
//     let count = 1;
//     console.log(count)
//     count++
// }
// counter()
// counter() // because in each function call a new execution context is created




// function outter(){
//     let a = 1;
//     function counter(){
//       console.log(a)
//       a++;
//     }
//     return counter;
//   }
  
//   const returnedFunc = outter()
//   returnedFunc()
//   returnedFunc()
//   returnedFunc()
//   returnedFunc()



// ___SET TIMEOUT___ 

// for (var a = 1; a <= 5; a++) { // its outer env
//     // var a = 1
//     setTimeout(function(){ // this is a function 
//         console.log(a) 
//      }, a * 1000);
// }

// 
//     var a = 1 ;
//     function(){
//         console.log(a)
//     }
// 
//     var a = 2 ;
//     function(){
//         console.log(a)
//     }
//


// The other solution is providing  the colsure 

for (var a = 1; a <= 5; a++) { 
  function counter(a){
    setTimeout(function(){
        console.log(a) 
     }, a * 1000);
  }
  counter(a)
}