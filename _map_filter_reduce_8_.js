// const arr = [2,4,6,8]

// function double(value){
//     return value * value
// }
// function triple(value){
//     return value * value * value
// }

// function mapping(arr,logic){
//     const returnedArr = []; // created an empty array
//     for(let i = 0; i<=3; i++){ // run the loop for all elements
//         returnedArr.push(logic(arr[i])) // pushed the value into an array
//     }
//     return returnedArr // return the new array
// }
// console.log("Custom function Returned Array")
// console.log(mapping(arr,double))


//  Map does the same things
// console.log("Map Returned Array")
// console.log(arr.map(double))



// ___ FILTER ___ 
// filter will only return the array with values who were true for the given condition
// const arr = [2,3,5,7,4]

// function odd(x){
//     return x % 2
// }
// function even(x){
//     return x % 2 == 0
// }
// const filteredArr = arr.filter(odd)
// console.log(filteredArr)


// ___REDUCE__
// const arr = [3,5,20,7]

// const max = arr.reduce((acc,curr)=>{
//     if(curr>acc){
//         acc=curr
//     }
//     return acc
// },0)

// console.log(max)



const users = [
    { firstName: "akshay", lastName: "saini", age: 26 },
    { firstName: "donald", lastName: "trump", age: 75 },
    { firstName: "elon", lastName: "musk", age: 50 },
    { firstName: "deepika", lastName: "padukone", age: 26 }
  ];


// {26:2, 75:1, 50:1}

// we have to return an object having all unique ages as keys
// the property of the keys would be the sum of the keys how many time they occured

// users.reduce((acc,curr)=>{
//     acc = curr.age 
//     acc[curr.age] = 
// },{})