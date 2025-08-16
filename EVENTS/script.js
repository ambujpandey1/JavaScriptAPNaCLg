let btn1=document.querySelector("#btn1");
// btn1.onclick=(e)=>{
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX,e.clientY);
//     console.log("ntn1 was clicker!");
//     let a=25;
//     a++;
//     console.log(a);
// }

btn1.addEventListener("click",() =>{
    console.log("button 1 was click handeler 1   ")
})


btn1.addEventListener("click",() =>{
    console.log("button 1 was click  handeler 2")
})


// btn1.addEventListener("click",() =>{
//     console.log("button 1 was click handeler 3 ")
// })

const handeler3= () =>{
    console.log("button 1 was click handeler 3 ")
}
btn1.addEventListener("click",handeler3)

btn1.addEventListener("click",() =>{
    console.log("button 1 was click  ahndeler 3")
})


btn1.removeEventListener("click",handeler3)


// let div=document.querySelector("div");
// div.onmouseover=(e) =>{
//     console.log("You are inside the div!")
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX,e.clientY);
// }