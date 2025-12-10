# gauss

Small utility to compute the Gauss sum 1+2+...+n = n*(n+1)/2.

Usage

CommonJS (Node):

```js
const gauss = require('gauss');
console.log(gauss(10)); // 55
console.log(gauss([1,2,3])); // 6 (uses length)
```

ES Modules:

```js
import gauss from 'gauss';
console.log(gauss(10));
```

Installation

- Local: `npm install /path/to/gauss`
- From registry: `npm install gauss` (if published)

API

- `gauss(n)` where `n` is a number: returns Number(n*(n+1)/2)
- `gauss(arrayLike)` where `arrayLike` has `.length`: returns Number(length*(length+1)/2)

License: MIT
