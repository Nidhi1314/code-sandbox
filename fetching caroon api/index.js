
async function fetchdata()
{try{
    const pokename=document.getElementById("pokemonname").value.toLowerCase();
    const display=document.getElementById("display");
    const image=document.getElementById("output");
    const response=await fetch("https://pokeapi.co/api/v2/pokemon/"+pokename);
    if(response.ok==true)
    {
        const data=await response.json();
       
        image.src=data.sprites.front_default;
        image.style.display="block";
    }
    else{
        throw new Error("no data for above search");
    }}
    catch(error)
    {
          display.textContent=error;
    }
}