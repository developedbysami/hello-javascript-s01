// function counter(){
//     var count = 0;
//     function increment(){
//         count++
//         console.log(count)
//     }
//     return increment
// }

// const count1 = counter()
// const count2 = counter()
// count1()
// count2()



function Counter(){
    this.counter = 0;
    this.increment = function(){
        this.counter++
        console.log(this.counter)
    }
    this.decrement = function(){
        this.counter--
        console.log(this.counter)
    }
}

const c = new Counter()
console.log(c.counter)
c.increment()
c.decrement()