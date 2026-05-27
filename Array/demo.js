//  let nums = [2,7,11,15]
//  let target = 9
// var twoSum = function(nums, target) {
//     for(let i=0; i<nums.length; i++){
//         for(let j=i+1; j<nums.length; j++){
//             if(nums[i]+nums[j] == target){
//                 return[i,j];
//             }
//         }
//     }
// };


// var strs= ["flower","flow","flight"] 
// let store = new Map()
// var longestCommonPrefix = function(strs) {
//     for(let i =0; i< strs.length; i++){
//         for(let j = 0; j< strs[i].length ; j++){
//             let comp = store.set(j, strs[i][j])
// console.log(comp)
//         }
//         if()
//     }
// };

// console.log(longestCommonPrefix(strs))
var strs = ["flower","flow","flight"];

var longestCommonPrefix = function(strs) {
    let result = "";

    for (let i = 0; i < strs[0].length; i++) {
        console.log("i :-", i)
        let char = strs[0][i];
        console.log("char/",char)

        for (let j = 1; j < strs.length; j++) {
            console.log(j)
            if (strs[j][i] !== char) {
                console.log(strs[j][i])
                return result;
            }
        }

        result += char;
    }

    return result;
};

console.log(longestCommonPrefix(strs));