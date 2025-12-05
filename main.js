import HashMap from "./HashMap.js";

const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log(test.capacity)
console.log(test.calcLoadFactor())


test.set('moon', 'silver')

console.log(test.calcLoadFactor())

test.set("moon", "cheese")
test.remove("lion")

console.log(test.keys())
console.log(test.values())
console.log(test.entries())

test.set("saturn", "rings")
test.set("jupiter", "gas")

console.log(test.length())