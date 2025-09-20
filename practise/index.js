
// console.log("i like apples");
// window.alert("this is an alert");//alert box
//it means we accessing document 
// document.getElementById("wh1").textContent =`hellow`;
// document.getElementById("wp1").textContent =`i love pizzas`;

// let age=3;
// console.log(typeof age);
// let firstname="nidhi";
// console.log(typeof firstname);
// console.log(`hello my name is ${firstname} and age is ${age}`);
// //numbers for arthimetic
// //boolenas//template literal
// let d=true;
// console.log(typeof d);
// console.log(`is this car for sale:${d}`);
//** exponent operator
 
// taking input using -> window prompt or html textbox
// let username=window.prompt("enter your username");
// console.log(`hello ! ${username}`);
// let username;
// document.getElementById("submit").onclick=function(){

// username=document.getElementById("name").value;
// console.log(username);
// document.getElementById("myh2").textContent=`hello ${username}`;

// }
// const pi=3.14159;
// let r;
// let circum;

// r=window.prompt("enter radius");
// r=Number(r);
// circum=2*pi*r;
// let result=document.getElementById("dice");
// let roll=document.getElementById("bt");
// roll.onclick=function()
// {
//     result.textContent=Math.ceil(Math.random()*6);
//     if(result.textContent==6)
//     {
//         result.style.color="red";
//         result.style.caretColor="yellow";
//         result.textContent="you won";
        
//     }
// }
// let myname=window.prompt("enter your full name");

// myname=myname.trim().charAt(0).toUpperCase() + myname.trim().slice(1).toLowerCase();
// console.log(myname);
//functions
//arrays that can hold more than 1 value
// let fruits=["apple","banana","mango"];
// fruits.push("kiwi");
// console.log(fruits);
// console.log(fruits.indexOf("kiwi"));
// fruits.pop();
// fruits.unshift("hellow");

// console.log(fruits);
// fruits.shift();
// console.log(fruits);
//returns -1 when index of element not found or element does not exit
//printing using for each loop
// for(let it of fruits)
//     {
//         console.log(it);
//     }
//     fruits.sort(); //alphabetical order
//     fruits.sort().reverse(); //reverse alphabetical order
//     console.log(fruits);
    //spread operator
    //unpacks arrays or strings into separate elements
//combining arrays//finding max and min from array

//rest parameters//function designed to accept any number of arguments
// let myname="nidhi shekhawat";
// let newname="shrashti";
// function total(...names)
// {
//     console.log(names);
// }
// total(myname,newname);
//ranodm password generator using js

// function generatepassword(length,lowercase,uppercase,numbers,symbols)
// {
//     const lowercasechars="abcdefghijklmnopqrstuvwxyz";
//     const uppercasechars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     const numberchars="0123456789";
//     const symbolchars="!@#$%^&*()_+";

//     let allowedchars=""; //empty string
//     let password="";
//     allowedchars+=lowercase?lowercasechars:"";
//     allowedchars+=uppercase?uppercasechars:"";
//     allowedchars+=numbers?numberchars:"";
//     allowedchars+=symbols?symbolchars:"";

//     for(let i=0;i<length;i++)
//         {
//             const randomindex=Math.floor(Math.random()*allowedchars.length);
//             password+=allowedchars[randomindex];
        
//         }

//         return password;

// }
// const passwordlength=6;
// const include_lowercase=true;
// const include_uppercase=true;
// const include_numbers=true;
// const include_symbols=true;

// const password=generatepassword(passwordlength,include_lowercase,include_uppercase,include_numbers,include_symbols);

// console.log(` your generated password is ${password}`);

// sum(printing,2,3);
// function sum(callback,a,b)
// {
//     let result=a+b;
//     callback(result);
// }
// function printing(a)
// {
//     console.log(a);
// }
// let numbers=[1,2,3,4];
// numbers.forEach(double);
// numbers.forEach(print);
// function double(num,index,array)
// {
//     array[index]=num*2;
// }
// function print(num)
// {
//     console.log(num);
// }
// let fruits=["apple","banana","mango"];
// fruits.forEach(capitalise);
// fruits.forEach(display);
// function capitalise(element ,index, array)
// {
//     array[index]=element.charAt(0).toUpperCase()+element.slice(1);
// }
// function uppercase(item,index,array)
// {
//      array[index]=item.toUpperCase();
// }
// function display(item)
// {
//     console.log(item);
// }
//formatting date using map
// const dates=["2024-6-11","2024-6-12","2024-6-13"];
// console.log(dates);
// const newdate=dates.map(formatdates);
// console.log(newdate);
// function formatdates(element)
// {
//     const parts=element.split("-");
//     return  `${parts[2]}/${parts[1]}/${parts[0]}`;
// }

//finding adult one from group of ages
// let ages=[12,4,5,56,23,18,2,8,19];
// let adult=ages.filter(isadult).sort();
// console.log(adult);
// function isadult(element)
// {
//     return element>=18;
// }

// const prices=[10];
// const newprice=prices.reduce((accumulator,element)=>Math.min(element,accumulator));
// console.log(newprice);

// class vehicles
// {
//     constructor(model,price)
//     {
//         this.model=model;
//         this.price=price;
//     }
//     display()
//     {
//         console.log(`model name of vehicle is ${this.model}`);
//         console.log(`price of vehicle is ${this.price}`);
//         console.log(`brand of vehicle is ${this.brand}`)
//     }
//     move(model)
//     {
//         console.log(`${model}is moving`);
    
//     }
// }
// const input1=window.prompt("enter model");
// const input2=window.prompt("enter price");
// const car=new vehicles("audi",1000000);
// const bike=new vehicles(input1,input2);
// bike.display();
// car.display();
// class  car extends vehicles{
//   constructor(model,price,brand)
//   {
//     super(model,price);
//     super.move(model);
//      this.brand=brand;
//   }
// }
// const car1=new car("jupiter",50000,"tvs");
// car1.display();
// class rectangle
// {
//     constructor(l,b)
//     {
//         this.height=l;
//         this.width=b;
//     }
//     set height(value)
//     {
//         if(value>0)
//             {
//                 this._height=value;
//             }
//             else
//             {console.error("height should be greater than 0")}
    // }
    // set width(value)
    // {
    //     if(value>0)
    //         {
    //             this._width=value;
    //         }
    //         else
    //         {console.error("width should be greater than 0")}
    // }
//     get height()
//     {
//         return this._height;
//     }
//     get width()
//     {
       
//      return this._width;
//     }
//     get area()
//     {
//         return (`${(this._height*this._width).toFixed(2)} cm`);
    
//     }
// }
// const input1=window.prompt("enter length");
// const input2=window.prompt("enter width");
// const rec=new rectangle(input1,input2);
// console.log(rec.height);
// console.log(rec.width);
// console.log(rec.area);

// class person
// {
//     constructor(firstname,lastname,age)
//     {
//         this.firstname=firstname;
//         this.lastname=lastname;
//         this.age=age;
//     }
//     set firstname(str)
//     {
//         if(typeof str==="string" && str.length>0)
//             {
//                 this._firstname=str;
//             }
//             else
//             {
//                 console.error("invlaid firstname");
//             }
//     }
//     set lastname(str)
//     {
//         if(typeof str==="string" && str.length>0)
//             {
//                 this._lastname=str;
//             }
//             else
//             {
//                 console.error("invlaid firstname");
//             }
//     }
//     set age(num)
//     {
//         if(typeof num==="number" && num>0)
//             {
//                 this._age=num;
//             }
//             else
//             {
//                 console.error("invlaid age")
//             }
//     }
//     get lastname(){return this._lastname;}
//     get age(){return this._age;}
//     get firstname(){return this._firstname;}
// }
// const input1=window.prompt("enter firstname");
// const input2=window.prompt("enter lastname");
// const input3=window.prompt("enter age");

// const person1=new person(input1,input2,Number(input3));
// console.log(person1.firstname);
// console.log(person1.lastname);
// console.log(person1.age);

//swaping the values
//destructuring using [],{}
//array elements to variables
// let fruits=["apple","banana","mango"];
// let [first,...extra]=fruits;
// console.log(first);
// console.log(extra);

//destructuring in objects and function paramters
// let person={
//     name:"nidhi",
//     age:"45",
//     job:"full stack developer",
// }
// function display({name,age,job})
// {
//     console.log(name);
//     console.log(age);
//     console.log(job);
// }
// display(person);

//nested objects
// class Address
// {
//     constructor(city,state,country)
//     {
//         this.city=city;
//         this.state=state;
//         this.country=country;
//     }
// }
// class person
// {
//     constructor(name,age,...address)//cause we want to pass different address componets and store it in array named address
//     {
//         this.name=name;
//         this.age=age;
//         this.address= new Address(...address);
//     }
// }
// const person1=new person("nidhi","34","delhi","delhi","india");
// console.log(person1.name);
// console.log(person1.age);
// for(let it in person1.address)
//     {
//         console.log(person1.address[it]);
//     }
// const eng=[{topic:"verbs",chapter:2},
//     {topic:"nouns",chapter:3},
//     {topic:"pronouns",chapter:4}


// ]
// let topics=eng.map((element)=>{ return element.topic});
// console.log(topics);
// const person=[
//     {name:"nidhi",cgpa:9.2},
//     {name:"trisha",cgpa:8.7},
//     {name:"shrashti",cgpa:7.8},
    
// ]
// person.sort((a,b)=>a.cgpa-b.cgpa);
// console.log(`people in asending order of cgpa=`,person);
// person.sort((a,b)=>a.name.localeCompare(b.name));
// console.log(person);

//suffle array
//  const cards=[1,2,3,4,5,6,7,8,9,10,'A','K','J','Q'];
//  cards.sort(()=>Math.random()-1); 
//  console.log(cards);
// const date= new Date();
// console.log(date);
// console.log(date.getFullYear());
// console.log(date.getDate());
// console.log(date.getHours());
// console.log(date.getTime());
// function counter(){
// let count=0;
// function getcount
// (
// ){return count;}
// function increment()
// {
    
//     count++;
//    console.log(`counter increased by 1 new value=`,count);
// }
// return {increment,getcount};
// }
// const obj=counter();
// console.log(obj.getcount());
// obj.increment();
// console.log(obj.getcount());
//keeping track of score in a game
// function score()
// {
//     let score=0;
//     function update(points)
//     {
//         score+=points;
//         console.log(`+${points}pts`);
//     }
//     function getscore()
//     {
//         return score;
//     }
//     return {update,getscore};
// }
// const player=score();
// player.update(10);
// player.update(20);
// player.update(30);
// console.log(`your final score is ${player.getscore()}`);

//set time out function

// let yourname=window.prompt("enter your name");
// const welcomemsg=document.getElementById("myh1");
// welcomemsg.textContent+=" "+((yourname=="" || " " || null )? "guest":yourname);
// const inputrow=document.getElementById("numb");
// const rowsWarning=document.getElementById("rowsWarning");
// inputrow.addEventListener("input",function()
// {
//     const value=inputrow.value;
    
//   const regex = /^[5-9]$|10/;

//   if (!regex.test(value) || isNaN(value)) {
//     rowsWarning.textContent = "Please enter a number between 5 and 10.";
//   } else {
//     rowsWarning.textContent = "";} // Hide warning on valid input
// });

// 
// 
// 
const mybox=document.getElementById("box");


// mybox.addEventListener("click",(event)=>{  event.target.style.backgroundColor="red";
//     event.target.textContent="ouch 🤯";});
//     mybox.addEventListener("mouseover",event=>{event.target.style.backgroundColor="black";
//         event.target.style.color="white";
//         event.target.textContent="dont do this this !❌";
//     })
//     mybox.addEventListener("mouseout",event=>{
//         event.target.style.backgroundColor="blue";
//         event.target.textContent="click me";
//     })
// let x=0;
// let y=0;
// document.addEventListener("keydown",event=>
//     {
//         event.preventDefault();
//        if(event.key.startsWith("Arrow"))
//         {
//             mybox.textContent="😬";
//             mybox.style.backgroundColor="black";
           
//             switch(event.key)
//             {
//                 case "ArrowUp":
//                 {
//                     y-=10;
//                     break;
//                 }
//                 case "ArrowDown":
//                 {
//                     y+=10;
//                     break;
//                 }
//                 case "ArrowLeft":
//                     {
//                         x-=10;
//                         break;
//                     }
//                 case "ArrowRight":
//                     {
//                         x+=10;
//                         break;
//                     }
//             }
//             mybox.style.top=`${y}px`;
//             console.log(mybox.style.top);
//             mybox.style.left=`${x}px`;

//         }
//     }
// )
// document.addEventListener("keyup",event=>{
//     mybox.textContent="😂";
//     mybox.style.backgroundColor="rgb(136, 136, 219)";
// })

//how to dispappear a html elelment using javascript
// mybt=document.getElementById("bt");
// myimg=document.getElementById("photo");
// mybt.addEventListener("click",(event)=>{
//     if(myimg.style.visibility==="hidden"){
//         myimg.style.visibility="visible";
//         mybt.textContent="hide";
//    }
//     else{
//     myimg.style.visibility="hidden";
//     mybt.textContent="show";}
   
// })

// let buttons=document.querySelectorAll(".mybt");
// buttons.forEach(button=>{
// button.classList.add("enabled");
// });
// buttons.forEach(button=>
//     {
//         button.addEventListener("mouseover",(event)=>
//         {
//             event.target.classList.toggle("hover");
//         });
//         button.addEventListener("mouseout",(event)=>
//             {
//                 event.target.classList.toggle("hover");
//             })

//     }
// )
// let slideindex=0;
// let intervalid=null;
// const slides=document.querySelectorAll(".slides img");
// document.addEventListener("DOMContentLoaded",initialiseslide);
// function initialiseslide()
// {
//     slides[slideindex].classList.add("displayslide");
//    intervalid= setInterval((nextslide), 5000);
// }
// function showslide(index)
// {
//     if(index>=slides.length)
//         {
//             slideindex=0;
//         }
//     else if(index<0)
//         {
//             slideindex=slides.length-1;
//         }
//         slides.forEach(slide=>slide.classList.remove("displayslide"));
//         slides[slideindex].classList.add("displayslide");
// }
// function nextslide()
// {
//        slideindex++;
//        showslide(slideindex);
// }
// function prevslide()
// {
//        slideindex--;
//          showslide(slideindex);
// }
// function task1(callback)
// {
//    setTimeout(() => {
//     console.log("task1 completed");
//     callback();
//    }, (3000));
// }
// function task2(callback)
// {
//    setTimeout(() => {
//     console.log("task2 completed");
//     callback();
//    }, (2000));
// }
// function task3(callback)
// {
//    setTimeout(() => {
   
//     console.log("task3 completed");
//     callback();
//    }, (1000));
// }
// task1(()=>
// {
//     task2(()=>
//     {
//         task3(()=>
//         {
//             console.log("all tasks completed");
//         })
//     })
// })
// function walk()
// {return new Promise((resolve,reject)=>
//     {
//         setTimeout(() => {
//             const truth=true;
//             if(truth)
//             resolve("walked dog completed");
//         else
//         reject("u did not walk");
            
//         }, 2500);
//     });
// }
// function clean()
// {
 
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(() => {
//             const truth=true;
//             if(truth){
//             resolve("cleaned");}
//             else
//             reject("u did not clean");
           
//         }, 3500);
//     });
// }
// function cook()
// {
//     return new Promise((resolve,reject)=>
//         {
//             setTimeout(() => {
//                 const truth=false;
//                 if(truth)
//                 resolve("cooked");
//             else
//             reject("u did not cook");
               
//             }, 1500);
//         });
// }

// // walk().then((output)=>
// //     {
// //         console.log(output);
// //         return clean();
// //     }).then((output)=>{
// //         console.log(output);
// //         return cook();
// //     }).then((output)=>
// //     {
// //         console.log(output);
// //         console.log("all tasks completed");
// //     }).catch((output)=>
// //     {
// //         console.error(output);
// //     });
// //async await
//  async function dochores()
//  {
//       try{
//         const walkdog= await walk();
//       console.log(walkdog);  
      
//       const cleankitchen=await clean();
//       console.log(cleankitchen);

//       const cookfood=await cook();
//       console.log(cookfood);
//       console.log("all tasks completed")
//       }
//       catch(error){
//          console.error(error);
//       }

      
//  }
//  dochores();

// const jsonnames=`["nidhi","shrashti","trisha","shubham","sakshi"]`;
// const jsonpeople=`[{"name":"hello",
//     "age": 30,
//      "place":"gwalior"},
  
//   {"name":"kitty",
//     "age": 20,
//      "place":"guwahati"},
//   {"name":"puppy",
//     "age": 10,
//      "place":"gaziabad"}
  
  
//   ]`;
//   console.log(jsonnames);
//   const names=JSON.parse((jsonnames));
//   console.log( names);
//   console.log(jsonpeople);
//   console.log(JSON.parse(jsonpeople));

fetch("people.json")
.then(response=>response.json())
.then(data=>{console.log("data fetched successfully",data);
    
    data.forEach(element => {
        console.log(element.name);
    });
})
.catch((error)=>console.error("error occured",error));
