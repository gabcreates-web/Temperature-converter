const textbox = document.getElementById("textbox");
const tofar = document.getElementById("tofar");
const tocel = document.getElementById("tocel");
const result = document.getElementById("res");
let temp;


function convert(){
  if(tofar.checked){
    temp = (textbox.value*9/5)+32;
    result.textContent = temp+"°F"
  } else if(tocel.checked){
    temp = (textbox.value-32)*5/9;
    result.textContent = temp+"°C"

  }
  else{
    result.textContent="Select a unit"
  }

}