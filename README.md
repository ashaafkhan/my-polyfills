# JavaScript Array Polyfills

Custom implementations of common JavaScript array methods built on `Array.prototype`. Each polyfill mirrors the native method's behaviour — including type checks and edge case handling — and is only defined if the method doesn't already exist.

---

## Methods

### `myMap(callback, thisArg?)`
> Mirrors `Array.prototype.map`

Creates a **new array** by calling `callback` on every element of the original array.

```js
const arr = [1, 2, 3, 4, 5];
arr.myMap((x) => x * 5); // [5, 10, 15, 20, 25]
```

---

### `myFilter(callback, thisArg?)`
> Mirrors `Array.prototype.filter`

Creates a **new array** with only the elements that pass the test implemented by `callback`.

```js
const arr = [1, 2, 3, 4, 5];
arr.myFilter((x) => x % 2 === 0); // [2, 4]
arr.myFilter((x) => x > 3);       // [4, 5]
```

---

### `myReduce(callback, initialValue?)`
> Mirrors `Array.prototype.reduce`

Reduces the array to a **single value** by applying `callback` from left to right. If no `initialValue` is provided, the first element is used as the accumulator.

```js
const arr = [1, 2, 3, 4, 5];
arr.myReduce((acc, val) => acc + val, 0); // 15
```

---

### `myForEach(callback, thisArg?)`
> Mirrors `Array.prototype.forEach`

Executes `callback` **once for each element**. Returns `undefined` (no return value).

```js
const arr = [1, 2, 3, 4, 5];
arr.myForEach((value, index) => {
  console.log(index, value);
});
```

---

### `myFlat(depth?)`
> Mirrors `Array.prototype.flat`

Flattens nested arrays up to the specified `depth` (default: `1`). Uses recursion internally.

```js
const arr = [1, [2, 3], [4, [5]]];
arr.myFlat(1); // [1, 2, 3, 4, [5]]
arr.myFlat(2); // [1, 2, 3, 4, 5]
```

---

## Error Handling

All polyfills throw appropriate errors to match native behaviour:

| Condition | Error |
|---|---|
| `callback` is not a function | `TypeError: <callback> is not a function` |
| Called on `null` or `undefined` | `TypeError: Array.prototype.<method> called on null or undefined` |
| `myReduce` on empty array with no initial value | `TypeError: Reduce of empty array with no initial value` |

---

## Files

| File | Method |
|---|---|
| `myMap.js` | `Array.prototype.myMap` |
| `myFilter.js` | `Array.prototype.myFilter` |
| `myReduce.js` | `Array.prototype.myReduce` |
| `myForEach.js` | `Array.prototype.myForEach` |
| `myFlat.js` | `Array.prototype.myFlat` |

---

## Usage

Run any file individually with Node.js:

```bash
node myMap.js
node myFilter.js
node myReduce.js
node myForEach.js
node myFlat.js
```
