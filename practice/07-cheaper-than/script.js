// Task 7: cheaperThan (Medium)
// Write a function that creates a filter callback.
//
// - cheaperThan(limit) returns a function that takes a product and returns true when its price is below the limit.
// - Use it with filter and map to log the names of the products cheaper than 10, then cheaper than 20.
//
// Expected result:
// ["Mouse", "Cable"]
// ["Keyboard", "Mouse", "Cable"]

const products = [
  { name: "Keyboard", price: 12 },
  { name: "Mouse", price: 5 },
  { name: "Monitor", price: 60 },
  { name: "Cable", price: 3 },
];

// your code
function cheaperThan(limit) {
  return function (product) {
    return product.price < limit; 
  };
}

const p10 = products.filter(cheaperThan(10)).map((p) => p.name);
const p20 = products.filter(cheaperThan(20)).map((p) => p.name);

console.log(p10);
console.log(p20); 