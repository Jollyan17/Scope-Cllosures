// Task 3: makeCounter (Medium)
// Write a function that returns a counter.
//
// - makeCounter() returns a function.
// - Every call of that function returns the next number: 1, 2, 3.
// - Create one counter, call it three times and log every result.
//
// Expected result:
// 1
// 2
// 3

// your code
function makeCounter() {
  let counter = 0; 
  return function () {
    return ++counter; 
  };
}

const counter = makeCounter(); // one counter

console.log(counter()); 
console.log(counter()); 
console.log(counter()); 
// 1
// 2
// 3





///////////////////////////////
const counter1 = makeCounter();
const counter2 = makeCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter1()); // 3

console.log(counter2()); // 1  
console.log(counter2()); // 2