

var plusOne1 = function(digits) {
    let str = digits.join("")
    let num = Number(str)
    let increase = num + 1
    let array = String(increase).split("").map(Number)
    console.log("array",array)
};



var plusOne = function(digits){
    for(let i=digits.length-1; i>= 0; i--){
        
        if(digits[i]<9){
            digits[i]++;
            return digits;
        }
        digits[i] = 0;
    }
    digits.unshift(1)
    return digits;
}

console.log(plusOne([9,9,9]))