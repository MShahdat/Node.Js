//& IIFE => Immideately Invoked Function Expression



//! normal approach

// var a = 30  // from file 1
// var a = 49  // from file 2

// console.log(a)  // replace the value


// let a = 30  // from file 1
// let a = 49  // from file 2

// console.log(a)  //! show error




//* solution using IIFE
(() => {
  let a = 30;
  console.log(a)
})();


(() => {
  let a = 49;
  console.log(a)
})();








  //& IIFE : function()

  //! normal approach 
  // function func1 (){
  //   console.log('jontu')
  // }

  // function func1(){
  //   console.log('pintu')
  // }

  // func1()



  //* solution
  (function func1() {
    console.log('jontu')
  })();


  (function func1() {
    console.log('pintu')
  })();
