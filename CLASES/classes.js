class Toyotocar{
   start(){
  console.log("Satrt");
   }
   stop(){
    console.log("Stop");
   }
   setBrand(brand){
        this.brandName=brand;
   }
}
let fortuner=new Toyotocar();
console.log(typeof(fortuner));
fortuner.start();
fortuner.stop();
fortuner.setBrand("fortuner");
//console.log(fortuner.setBrand("fortuner"));
