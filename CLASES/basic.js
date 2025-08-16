// const student={
//     fullName:"Ambuj Pandey",
//     marks:8,
//     printMarks:function(){
//         console.log("marks=",this.marks); // student.marks
//     }
// };
// console.log(student);

// student.printMarks();


const employee={
    calcTax(){
        console.log("Tax rate is 10%");
    },
    calcTax2:function(){
        console.log("tax is 10%");
    }
}

employee.calcTax();


const karanArjun={
    salery:10000,
    calcTax(){
        console.log("tax rate is 20%");
    }
}

karanArjun.__proto__=employee;