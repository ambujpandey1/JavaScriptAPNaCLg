let a=[85,97,44,37,76,60];
let sum=0;
for(let i of a){
    sum+=i;
}
let avg=sum/a.length;
console.log(sum);
console.log(avg);
console.log(`Avg marks of the class = ${avg}`);