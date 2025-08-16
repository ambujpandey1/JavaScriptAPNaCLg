// try-catch
// try{
//     ..normal code
// }
// catch(err){ err is error object
//     ...handling error
// }

let a=5;
let b=23;
console.log("a+b=",a+b);
console.log("a*b=",a*b);
try{
console.log("a+c=",a+c); /// error 
}catch(err){
    console.log("error=",err);
}
console.log("a/b=",a/b);
console.log("a**b=",a**b);