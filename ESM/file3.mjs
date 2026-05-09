
export const add = (a, b) => {
  return a + b
}

export const sub = (a, b) => {
  if(a > b){
    return a - b
  }
  return b - a
}

export const mul = (a, b) => {
  return a * b
}

export const div = (a, b) => {
  
  if( b === 0 ){
    return 'invalid input!'
  }
  return a / b
}