//& all imported value


// import a from './file1.mjs'
// console.log('default imported valuse : ', a)


import {a, b} from './file1.mjs'
import { add, sub, mul, div } from './file3.mjs'

console.log('exported values : ', a , 'and', b)

console.log('addition : ', add(a, b))
console.log('subtraction : ', sub(a, b))
console.log('multiplication : ', mul(a, b))
console.log('division : ', div(a, b))
