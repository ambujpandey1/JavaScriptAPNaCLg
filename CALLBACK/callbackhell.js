// nested
// let ag=19;
// if(ag>=18){
//     if(ag>=60){
//     console.log("senior");
//     }
//     else{
//     console.log("middle");
//     }
// } else{
//     console.log("child");
// }  



function getData(dataId,getNextData){
    setTimeout(()=>{
        console.log("data ",dataId);
        if(getNextData){
        getNextData();
        }
    },4000);
}


// callback hell (problem)---> solve karta hai promises
getData(1,()=>{     // after 4 sec
    getData(2 ,()=>{  // after 4 s3c to after 4 sec(8 sec)
        getData(3,()=>{
            getData(4);
        });   // after 12
    })
});
