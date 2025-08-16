let arr=[250,645,300,900,50];
let i=0;
for( let val of arr){
  //console.log(`value at index ${i}= ${val}`);
  let offer=val/10;
  arr[i]-=offer;
  console.log(`value of array after off offer = ${arr[i]}`);
  i++;

}
console.log(arr)




// for a given array with 5 item ->[250,645,300,900,50]
// all items have an offer of 10% off on them, channge the array to store final price 
// aafter applying offer;














