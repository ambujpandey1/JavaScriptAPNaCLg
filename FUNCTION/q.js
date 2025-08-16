let n=5;
let arr=[];
for(let i=1;i<=n;i++){
    arr[i-1]=i;
}

console.log(arr);

let sum=arr.reduce((res,curr)=>{
    return res+curr;
})

console.log(sum);


let fact=arr.reduce((res,curr)=>{
    return res*curr;
})

console.log(fact);