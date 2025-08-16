let namasteBtb =  document.querySelector('button');
namasteBtb.addEventListener('click', inputbtn);
function inputbtn(){
    //alert("Namaste My Frinds!");
    let name=prompt('Enter name of student');
    namasteBtb.textContent='Rahul No 1:'+name;

}
