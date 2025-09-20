const display = document.getElementById('display');
let timer= null;
let starttime=0;
let elapsedtime=0;
let running=false;
function start()
{
   if(!running)
   {
      starttime=Date.now()-elapsedtime;
        timer=setInterval(update,1);
        running=true;
   }
  
}
function pause()
{
    if(running)
        {
            clearInterval(timer);
            elapsedtime=Date.now()-starttime;
            running=false;
        }

}
function reset()
{
    clearInterval(timer);
    elapsedtime=0;
    starttime=0;
    display.textContent="00:00:00:00";
    running=false;
}
function update()
{
   const currenttime=Date.now();
   elapsedtime=currenttime-starttime;
   let hours=Math.floor(elapsedtime/1000/60/60).toString().padStart(2,"0");
   let minutes=Math.floor((elapsedtime/1000/60)%60).toString().padStart(2,"0");
   let seconds=Math.floor((elapsedtime/1000)%60).toString().padStart(2,"0");
   let miliseconds=Math.floor(elapsedtime%1000/10).toString().padStart(2,"0");

   display.textContent=(`${hours}:${minutes}:${seconds}:${miliseconds}`);

}