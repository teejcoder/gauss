const gauss = require('./gauss.js');

function assertEqual(a,b,msg){
  if (a !== b) {
    console.error('FAIL:', msg, a, '!==', b);
    process.exit(1);
  }
}

console.log('Running tests...');
assertEqual(gauss(10), 55, 'gauss(10)');
assertEqual(gauss(100), 5050, 'gauss(10)');
assertEqual(gauss([1,2,3]), 6, 'gauss([1,2,3])');
assertEqual(gauss([1,2,3,4,5]), 15, 'gauss([1,2,3,4,5])');
assertEqual(gauss({length:4}), 10, 'gauss({length:4})');
console.log('All tests passed.');
