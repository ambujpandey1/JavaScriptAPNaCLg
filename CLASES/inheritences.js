// class Parent{
//     hello(){
//         console.log("Hello");
//     }
// }

// class Child extends Parent{

// }

// let obj=new Child();
// obj.hello();


// class Person{
//     eat(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
//     work(){
//         console.log("do nothingh");  // do not execute
//     }

// }

// class engineer extends Person{
//     work(){
//         console.log("Solve problems, build something");
//     }
// }
// let Ambuj=new engineer();
// Ambuj.work();
// Ambuj.eat();
// Ambuj.sleep();


// super keword

class Person{
    eat(){
        console.log("eat");
    }
    constructor(name){
        //console.log("Enter parent consutructre");
        this.species="hello sapiens";
        this.name=name;
    }
    work(){
        console.log("do nothingh");  // do not execute
    }

}

class engineer extends Person{
    constructor(branch,name){
      //  console.log("Enter child consutructre");
        super(name); // to invoke parent class constructer
        this.branch=branch;
       // console.log("Exit child consutructre");
    }
    work(){
        super.eat();
        console.log("Solve problems, build something");
    }
}
let engobj=new engineer("Chemical engineer","Ambuj");
console.log(engobj);
engobj.work();