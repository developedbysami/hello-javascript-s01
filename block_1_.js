function outest(){
    let marks = 23;
    function a(){
        let age = 1;
        function b(){ 
            console.log(age,marks)
        }
        return b;
    }
    return a
}

const run = outest()()
run()

