console.log("start")

setTimeout(() => {
    console.log("callback...")
}, 1000);

let startTime = new Date().getTime()
let endTime = startTime;

while(endTime <= startTime + 10000){
    endTime = new Date().getTime()
}
console.log("10 Seconds Expires")