// const circleArr = [3,1,2,4]

// function calcRadius(radiusArr){
//     const returnedArr = []
//     for(let i = 0; i<=3; i++){
//         returnedArr.push(Math.PI * radiusArr[i] * radiusArr[i])
//     }
//     return returnedArr
// }

// const value = calcRadius(circleArr)
// console.log(value)



// ____BETTER APPROACH____ 


const circleArr = [3,1,2,4]

function area(radiusArr){
    return Math.PI * radiusArr * radiusArr
}
function circumFerence(radiusArr){
    return 2* Math.PI * radiusArr * radiusArr
}


function calculate(radiusArr,logic){
    const returnedArr = []
    for(let i = 0; i<=3; i++){
        returnedArr.push(logic(radiusArr[i]))
    }
    return returnedArr
}

const value = calculate(circleArr,area)
console.log(value)


console.log(circleArr.map(area))