function press(value){
    document.getElementById("display").value+=value;

}
function calculate(){
    let output=document.getElementById("display").value;
    document.getElementById("display").value=eval(output);

}
function cleardisplay(){
    document.getElementById("display").value="";
}
