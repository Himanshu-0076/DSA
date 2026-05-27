var fizzBuzz1 = function(n) {
if(!Number.isInteger(n) || n <= 0){
    throw new Error("Number should be and integer and greater than 0 ")
}

    const arr1 = []
    
    for(let i=1; i<=n; i++){
    if(i%3 === 0 && i%5 === 0){
        arr.push("FizzBuzz")
    }else if(i%3 === 0){
        arr.push("Fizz")
    }else if(i % 5 === 0 ){
        arr.push("Buzz")
    }else{
        arr.push(i.toString())
    }
    }
  return arr1;  
};

// const result = fizzBuzz(15);
// console.log(15, result)


// Alternate solution

var fizzBuzz = function(n) {
if(!Number.isInteger(n) || n <= 0){
    throw new Error("Number should be and integer and greater than 0 ")
}

const arr = [];
    for(let i=1; i<=n; i++){
        let output = "";

        if(i %3 === 0){
            output += "Fizz"
        }

        if(i % 5 === 0){
            output += "Buzz"
        }

        arr.push(output || i.toString());
}

return arr;

}

const result = fizzBuzz(15);
console.log(15, result)