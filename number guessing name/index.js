const min=1;
const max=100;
const ans=Math.ceil(Math.random()*(max-min)+min);
// console.log(ans);
let attempts=0;
let guess;
let running=true;
while(running)
    {
        guess=window.prompt(`guess a number between ${min} and ${max}`);
        guess=Number(guess);
        console.log(typeof guess,guess);
        if(isNaN(guess))

            {
                window.alert("please enter a valid number");

            }
        //     else if(guess===null || guess==="")
        //         {
        //             window.alert("please enter something");
                   
        //         }
               
        else if(guess<min || guess>max)
            {
                window.alert("please enter a valid number");
            }
        else 
            {
                attempts++;
                if(guess<ans)
                    {
                        window.alert("too low ! try again!");
                    }
                else if(guess>ans)
                    {
                        window.alert("too high ! try again!");

                    }
                    else{
                        window.alert(`wow you guessed it correct!! in ${attempts} attempts`);
                        running=false;
                    }

               
            }
       
    }