//  let promise= new Promise( (resolve, reject) => {
//        console.log("I am a promise");
//        //resolve("succes");
//        reject("some error occured");
//  });

 function getData(dataId,getNextData){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            // console.log("data",dataId);
            // resolve("succes");
            reject("error");
            if(getNextData){
                getNextData();
            }
        },11000);
    });
 }