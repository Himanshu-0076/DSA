

const brackets = {
    "(": ")",
    "{" : "}",
    "[" : "]"
}

var isValid = function(s) {
    const bracketArray = [];
    for(let char of s){
        if(brackets[char]){
            bracketArray.push(char);
        }
        else if(char === ")" || char === "}" || char === "]"){
            const lastOpeningBracket = bracketArray.pop();
            if(brackets[lastOpeningBracket] !== char){
                return false;
            }
        }
    }

    return bracketArray.length === 0;
};


console.log(isValid("(}"))