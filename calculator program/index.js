const display=document.getElementById("display");
let enable=false;
function appendtodisplay(val)
{
    if(enable)
    display.value+=val;
}
function calculate()
{
  if(enable)
    {
        try{
        display.value=eval(display.value);
        if(display.value==Infinity)
            {
                display.value="cannot divide by 0 !"
            }
  }
        catch(error){
        display.value="ERROR !";
        }
    }
}
function del()
{
    display.value=display.value.slice(0,display.value.length-1)
}
function cleardisplay()
{
     display.value="";
    
}
function off()
{
    
    
    enable=false;
    display.style.backgroundColor=" grey";
    display.value="";
}
function on()
{
    
    
    
    enable=true;
    display.style.backgroundColor="rgb(211, 200, 200)";
}