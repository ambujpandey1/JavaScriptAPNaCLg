let DATA = "secret information"

class User{
    constructor(name, email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log("data= ", DATA);
    }
}

class Admin extends User{
    constructor(name,email){
        super(name,email);
    }
    editData(){
        DATA="Some new value";
    }
}


let student1= new User("Ambuj","ambujp863@gmail.com");
let student2= new User("Pooja","poojadevi8765@gmail.com");
let teacher1=new User("Dean","dean23@gamil.com");


let admin1=new Admin("admin","admin234@gmail.com");