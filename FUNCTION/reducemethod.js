// let arr=[1,2,3,4,5];

// let output=arr.reduce((res,curr)=>{
//     return res+curr;
// })

// console.log(output);




// find largest number
let arr=[1,2,11,12,5];

let output=arr.reduce((prev,curr)=>{
    return prev>curr ? prev:curr;
})

console.log(output);