let gameNum=25;
let num=prompt("Enter rhe numebr(Enter o for Exit):");
while(num !=0){
    let num=prompt("Enter rhe numebr(Enter o for Exit):");
if(gameNum==num){
    console.log("win");
}
else if(num> gameNum){
    console.log("you number is bigger");
}
else{
    console.log("Your number is lesr");
}
}