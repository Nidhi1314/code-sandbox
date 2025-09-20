const choices=["rock","paper","scissor"];
const playerdisplay=document.getElementById("player");
const compdisplay=document.getElementById("computer");
const resultdisplay=document.getElementById("result");

function play(playerchoice)
{
    resultdisplay.innerhtml="";
    playerdisplay.innerHTML="";
    compdisplay.innerhtml="";
    
    const computerchoice=choices[Math.ceil(Math.random()*2)];
    console.log(playerchoice,computerchoice);
    let result="";
    if(computerchoice===playerchoice)
        {
            result="its a tie";
            resultdisplay.style.color="black";
        }
    else if(computerchoice==="rock" && playerchoice==="scissor"
        || computerchoice==="paper" && playerchoice==="rock"
        || computerchoice==="scissor" && playerchoice==="paper")
    {
        result="You lost !!";
        resultdisplay.style.color="red";

    }
    else{
        result="You won !!";
        resultdisplay.style.color="green";
    }
    resultdisplay.textContent=result;
    playerdisplay.textContent=playerchoice;
    compdisplay.textContent=computerchoice;
}