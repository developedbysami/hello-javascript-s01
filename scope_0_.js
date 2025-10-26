// function a(){
//     var b = 2; // var is functional scope variable
//     c()
//     function c(){
//         var d = 23;
//         console.log(b) // local memory + lexcial env of its parent
//     }
// }

// a()

// LET CONST VAR 

// let a;
// console.log(a)

// 🧠 Step-by-step explanation

// JavaScript hoisting

// | Keyword | Hoisted? | Initialized? | Default Value | Accessible before declaration? |
// | ------- | -------- | ------------ | ------------- | ------------------------------ |
// | `var`   | ✅ Yes    | ✅ Yes    | `undefined`   | ✅ (gives `undefined`)          |
// | `let`   | ✅ Yes    | ❌ No     | —             | ❌ (ReferenceError → TDZ)       |
// | `const` | ✅ Yes    | ❌ No     | —             | ❌ (ReferenceError → TDZ)       |


// During the compilation phase, variable declarations (not assignments) are hoisted to the top of their scope.

// However, let and const are hoisted without initialization.

// This means the variable exists in a “temporal dead zone (TDZ)” from the start of the block until the line where it’s declared.


// Temporal Dead Zone (TDZ)

// The TDZ prevents access to the variable before its declaration line executes.

// Accessing the variable before the declaration causes a ReferenceError.

// What happens here

// When console.log(a) runs, the variable a is already known to exist (because it’s hoisted).

// But since the declaration line let a; hasn’t executed yet, a is still in the TDZ.

// So, trying to use it gives:

// ReferenceError: Cannot access 'a' before initialization

// ✅ Correct usage example

// If you move the console.log after the declaration:

// let a;
// console.log(a); // undefined


// Now it works — because the TDZ has ended, and a is initialized (but still undefined).

