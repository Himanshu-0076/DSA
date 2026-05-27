// var isPalindrome = function(x) {
//     if(!Number.isInteger(x)){
//         throw new Error("Enter a number")
//     }

//     const result = x.toString().split("").reverse().join("");
//     return result === x.toString();
//     console.log(result)
// };

// console.log(123, isPalindrome(123))

var isPalindrome = function(x){
    if(x < 0 || x< 10){
        return true ;
    }

    let reversenumber = 0;
    let digitLeft = x;

    while (digitLeft > 0){
        
        const lastdigit = digitLeft % 10;
        digitleft = Math.floor(digitLeft / 10);
        reversenumber = reversenumber * 10 + lastdigit;
        
    }
    return x === reversenumber;

};

console.log(121, isPalindrome(121));
