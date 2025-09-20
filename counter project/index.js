let db=document.getElementById("decrease");
let r=document.getElementById("reset");
let ib=document.getElementById("increase");
let countlabel=document.getElementById("counter");
let count=0;
db.onclick=function()
{   
   count--;
   countlabel.textContent=count;
}
ib.onclick=function()
{   
    count++;
    countlabel.textContent=count;
}
r.onclick=function()
{   
    count=0;
    countlabel.textContent=count;
}