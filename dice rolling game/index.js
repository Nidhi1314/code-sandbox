let button=document.getElementById("roll");
const result=document.getElementById("dice result");
const diceimages=document.getElementById("images");
let number=document.getElementById("dice");
let values=[];
let images=[];
button.onclick=function()
{
    diceimages.innerHTML="";
    values=[];
    images=[];
   for(let i=1;i<=number.value;i++)
    {
        let value=Math.ceil(Math.random()*6);
        values.push(value);
        images.push(`<img src="dice images/${value}.png" alt="dice no. ${value}">`);
    }
    result.textContent=`dice values:${values.join(", ")}`;
    diceimages.innerHTML=images.join("");
}