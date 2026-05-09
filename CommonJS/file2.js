const {a} = require('./file1')
const {a : x} = require('./file1') // rename into x

const {a : y} = require('./file3')

//! not efficient approach every time import
// const add = require('./utility/add')
// const sub = require('./utility/sub')
// const mul = require('./utility/mul')
// const div = require('./utility/div')


//* efficient apporach 
const {add : p, sub: q, mul, div} = require('./utility/index')

console.log('from file 1 : ', x)
console.log('from file 3 : ', y)

console.log('addition : ', p(x, y))
console.log('subtraction : ', q(x, y))
console.log('multiplicaiton : ', mul(x, y))
console.log('division : ', div(x, y))
