// // // // // // // // console.log("Hello Welcome to javascript class")

// // // // // // // // // 30 'value of a'
// // // // // // // // // script.js:10 40 'in block'
// // // // // // // // // script.js:12 40 'outside'

// // // // // // // // var a=10;
// // // // // // // // var a=30;
// // // // // // // // console.log(a,"value of a")

// // // // // // // // {
// // // // // // // //     var a=40;
// // // // // // // //     console.log(a,"in block")
// // // // // // // // }
// // // // // // // // {
// // // // // // // //     console.log(a,"another block")
// // // // // // // // }

// // // // // // // // console.log(a,"outside")


// // // // // // // // let num=12;
// // // // // // // // console.log(num,"its declared by using let keyword")
// // // // // // // //  num =15;
// // // // // // // // console.log(num, "reinstialize")

// // // // // // // // {
// // // // // // // //     // console.log(num,"accessing brfore initilaisation")
// // // // // // // //       num = 60;
// // // // // // // //     console.log(num,"re-declare")
// // // // // // // // }


// // // // // // // // console.log(num,"outside")


// // // // // // // // const name="uday";
// // // // // // // // {
// // // // // // // //      name="akarsh"
// // // // // // // // }


// // // // // // // let a=7;
// // // // // // // let b=2;
// // // // // // // console.log(a/b)

// // // // // // // // premitive data types and non premitive data types
// // // // // // // //string. 
// // // // // // // let name=" akarsh"
// // // // // // // let x= 'uday'
// // // // // // // let y=`bindu`

// // // // // // // let number="98765"


// // // // // // // let num = 1753 // number;
// // // // // // // let admin=true // boolean;
// // // // // // // let result;
// // // // // // // console.log(result)

// // // // // // // let xyz=null;


// // // // // // // // array and object 

// // // // // // // let array=["name", 56, true,undefined, null]

// // // // // // // console.log(array[0])
// // // // // // // console.log(array[1])
// // // // // // // console.log(array[2])
// // // // // // // console.log(array[3])
// // // // // // // console.log(array[4])
// // // // // // // console.log(array[5])


// // // // // // // let obj={
// // // // // // //     name:"akarsh",
// // // // // // //     age:28,
// // // // // // //     role:"trainer",
// // // // // // //     company:"freelance"
// // // // // // // }

// // // // // // // console.log(obj.name)

// // // // // // // console.log(obj["name"])

// // // // // // // //  >= <=

// // // // // // // // == ===


// // // // // // let a=10;
// // // // // // let b="10";
// // // // // // console.log(a===b)


// // // // // var a=10;
// // // // // if(a=="10"){
// // // // //     let a=40;
// // // // //     console.log(a) //
// // // // // }
// // // // // console.log(a)

// // // // // // let x=30;

// // // // // {
// // // // //    let x=40;
// // // // //     console.log(x); //40
// // // // // }
// // // // // console.log(x) //40


// // // // let a=10;
// // // // let b=20;
// // // // // console.log(a+b)

// // // // // let x=40;
// // // // // let u=40;
// // // // // console.log(x+u)
// // // // sum(20,20)
// // // // function sum(a,b){
// // // // console.log(a+b,"sum is getting called")
// // // // }


// // // // sum(10,20)


// // // // // aarray and string and object
// // // // // if else

// // // // let age= 1;
// // // // if(age>=18){
// // // //     console.log("user can vote")
// // // //     // user is allwoed to vote
// // // // }else{
// // // //     // user can't vote.
// // // //     console.log("user can't vote.");
    
// // // // }


// // // // let marks=90;
// // // // 90>=90
// // // // // A= 91 , B= 80-90, c= below the 80

// // // // if(marks>90){
// // // //     console.log("user is pass with A grade")
// // // // }
// // // // else if(marks >= 90 || marks >= 80){
// // // //     console.log("user is pass with B grade")
// // // // }

// // // // else{
// // // //     console.log("user is fail with c grade")
// // // // }



// // // // console.log("hello");
// // // // console.log("hello");
// // // // console.log("hello");
// // // // console.log("hello");
// // // // console.log("hello");


// // // // // pre and post

// // // // let j=10;
// // // // // console.log(j--)
// // // // console.log(--j)



// // // // // for loop  


// // // // // for(initialization;condition;inc/decre )


// // // // // print a number from 1-5. // 1 2 3 4 5

// // // // for (let i=1;i<=100;i++){
// // // // console.log(i,"ite")
// // // // }


// // // // //  while

// // // // // while(condition){

// // // // // }

// // // // let num=5
// // // // while(num>=1){ // 1<=5
// // // // console.log(num,"num")
// // // // num--
// // // // }


// // // // let number=123456789;
// // // // //39867// %
// // // // // result= 39867
// // // // let result=0;   // result*10+ 3 

// // // // // 0*10 + 3= result
// // // // // reminder as 9 
// // // // // 3*10+9= 30+9=39
// // // // //39*10+8=390+8=398
// // // // // console.log(number%10)
// // // // // console.log(Math.floor(number/10))

// // // // while(number>0){
// // // // let reminder=number%10;
// // // // result=result*10+reminder;
// // // // number=Math.floor(number/10)
// // // // }
// // // // console.log(result)

// // // // //. 1-50 u have to sum 1+2+3+456---50;

// // // // // let sum = 0;
// // // // // i=1
// // // // //sum=0+1=1
// // // // //i=2
// // // // // sum=1+2=3
 
// // // // // for (let i = 1; i <= 50; i++) {
// // // // //     sum =sum+ i;
// // // // // }
 
// // // // // console.log("Sum of integers is: " + sum);



// // // let array=[1,2,3,4,4]
// // // // console.log(array[6])
// // // let data=["wfef","sdfs","sdf"];

// // // let result=0
// // // for (let i=0;i<=array.length-1;i++){
// // //     console.log(array[i])
// // //     if(array[i]%2!==0){
// // //  result=result+array[i]
// // //     }

   
// // // }

// // // console.log(result)


// // // let string="lavanya";

// // // // console.log(string[8])

// // // // l
// // // // a 
// // // // v 

// // // // inbuilds of array>> push , pop, shift, unshift, map, filter, reduce, indexOf, includes,join

// // // let arr=[1,2,3,7,5,3,6,43,35,5]

// // // // let res=arr.push("remove part")
// // // // console.log(arr,"array",res);

// // // // let rem=arr.pop()

// // // // console.log(arr,"array",rem);


// // // let res=arr.unshift("remove part")
// // // console.log(arr,"array",res);

// // // let rem=arr.shift()

// // // console.log(arr,"array",rem);

// // // console.log(arr.length);

// // // console.log(arr.includes(3))
// // // console.log(arr.indexOf(350))

// // // console.log(arr.join(" "))
// // // console.log(arr.reverse())

// // // let result2=arr.sort((a,b)=>a-b)
// // // console.log(result2)

// // // // Map, filter, reduce

// // // function a(){

// // // }
// // // a(b())

// // // function b(){

// // // }

// // // // let arrow=()=>{
// // // //     return
// // // // }

// // // // let arr=[1,2,3,7,5,3,6,43,35,5]
// // // arr[0]=4
// // // let res3=arr.map((item)=>{return item*3})
// // // console.log(res3,"res," ,arr)


// // // let res4=arr.filter((item)=>{return item%2==0})
// // // console.log(res4,"res," ,arr)



// // // // let res=0+1 
// // // let res5=arr.reduce(
// // //     (acc,cur)=>{
// // //         console.log(acc,cur);
        
// // // return acc+cur
// // //     },0
// // // )
// // // console.log(res5,"res," ,arr)


// // // strings: 
// // let str=" Hello Guys!! How are you "
// // str[0]="p"
// // console.log(str.length);

// // console.log(str.toUpperCase())
// // console.log(str.toLowerCase());
// // console.log(str.includes("Guys"))
// // console.log(str.replace("sdfgh","Uday"))
// // console.log(str.split(" "))
// // console.log(str.trim())

// // // objects:
// // let user={
// //     name:"Bindu",
// //     batch:"Online GenAI",
// //     RollNo:4,
// //     Adr:{
// //         plot:34,
// //         streat:"sdfgh",
// //         country:"India"
// //     }
// // }

// // console.log(user.name)
// // console.log(user.batch)
// // console.log(user["RollNo"])
// // user.phone=9876543211
// // console.log(user)
// // console.log(Object.keys(user))
// // console.log(Object.values(user))
// // console.log(Object.entries(user))

// // let result={...user}
// // result.Adr.plot=89
// // result.name="uday"
// // console.log(result)
// // console.log(user)


// // // async tasks
// // console.log("first task")
// // setTimeout(()=>{
// // console.log("im printing after 2sec")
// // },1000)

// // let id=setInterval(()=>{
// // console.log("im printing after 2sec")
// // },1000)

// // setTimeout(()=>{
// //     clearInterval(id)
// // },5000)

// // console.log("second task");

// // // promise: 
// // // pending
// // //resolve (success)
// // //rejected (fail)


// // let promise= new Promise((res,rej)=>{

// // let success=true;
// // if(success){
// //     res("Data is fetch")
// // }else{
// //     rej("Error or failed")
// // }
// // })

// // promise.then((result)=>{console.log(result)}).catch((er)=>{console.log(er)})

// // let promise2= new Promise((res,rej)=>{

// // let success=true;
// // if(success){
// //     res("Data is fetch2")
// // }else{
// //     rej("Error or failed2")
// // }
// // })

// // promise2.then((result)=>{console.log(result)}).catch((er)=>{console.log(er)})


// // async and await 



// function getData(){
//     return new Promise((res,rej)=>{
// setTimeout(()=>{
//     res("its getting resolved buy promise")
// },2000)
// })
// }

// async function fetchData() {
//     console.log("another first operation")
//     let result=await getData();
//     console.log(result,"result")

//     console.log("another last operation")
// }

// fetchData();


// let element=document.getElementsByTagName("h1")
// // element[0].innerText="welcome"
// element[0].innerHTML="<p>loremjkhasdgfuday</p>"
// console.log(element);

// let ele2=document.getElementById("head3")
// console.log(ele2.innerText)
// ele2.style.color="purple";
// ele2.style.backgroundColor="yellow";

// let ele3=document.getElementsByClassName("head2")
// ele3[0].style.color="red"
// console.log(ele3[0].innerText)
// const id=setInterval(()=>{
//     console.log("alarms")
// },1000)
// let btn= document.getElementById("btn")
// btn.addEventListener("click",()=>{
//     alert("hello im getting clicked")
//     clearInterval(id)
// })

// let cont=document.getElementById("container")

// let p =document.createElement("p")
// p.innerText="I am a new paragraph"
// cont.appendChild(p)


let form=document.getElementById("myForm");

form.addEventListener("submit",function(e){
e.preventDefault()
    let name=document.getElementById("name").value
    let email=document.getElementById("email").value
    console.log("data",name,email)

if(name=="" || email==""){
    alert("All fields are required")
    return
}

let result=document.getElementById("result");

let p=document.createElement("p")
p.innerText=`My name is ${name} and My email id is ${email}`
p.classList.add("result")
result.classList.remove("toggle")

result.appendChild(p)
form.reset();
})
fetch("https://jsonplaceholder.typicode.com/posts")
.then(res=>res.json())
.then(result=>{
    result.forEach(user=>{
        const div=document.createElement("div")
        div.innerHTML=
        `<h1>${user.title}</h1>`
        let datafetch=document.getElementById("fetchData")
        div.style.border="2px"
        div.style.borderStyle="solid"
        datafetch.appendChild(div)
    })
})
.catch(err=>console.log(err,"error"))


