let modebtn=document.querySelector("#mode")
let currMode="Light";
let body=document.querySelector("body");
modebtn.addEventListener("click",()=>{
    if(currMode==="Light"){
        currMode="dark";
        // document.querySelector("body").style.backgroundColor="black";
        body.classList.add("dark")
        body.classList.remove("Light");
    }else{
        currMode="Light";
        // document.querySelector("body").style.backgroundColor="white";
        body.classList.add("Light")
        body.classList.remove("dark");
    }
    console.log(currMode)
})