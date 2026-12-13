// Task 9: shoppingList (Hard)
// Keep a list that only your functions can change.
//
// - makeList() returns an object with add(item), count() and getAll().
// - The array is a variable inside makeList.
// - getAll() returns a copy of the array. Use slice().
// - Add "Milk" and "Bread". Log count().
// - Take a copy with getAll(), push "Eggs" into the copy, then log count() again and log getAll().
//
// Expected result:
// 2
// 2
// ["Milk", "Bread"]

// your code
function makeList() {
  const items = [];

  return {
    add: (item) => { items.push(item); },
    count: () => items.length,
    getAll: () => items.slice(),
  };
}

const list = makeList();

list.add("Milk");
list.add("Bread");
console.log(list.count());

const copy = list.getAll();
copy.push("Eggs");

console.log(list.count());
console.log(list.getAll());