let First=document.querySelector("#First")
let Second=document.querySelector("#Second")
let Username=document.querySelector("#Username")
let email=document.querySelector("#email")
let Password=document.querySelector("#Password")
let Sign=document.querySelector("#Sign")

Sign.addEventListener("click",function(e){
e.preventDefault()
if(First.value===""^Second.value===""^Username.value===""^email.value===""^Password.value===""){
    alert("من فضلك ادخل باقي البيانات")
}
else
{
 localStorage.setItem("First",First.value);
 localStorage.setItem("Second",Second.value);   
 localStorage.setItem("Username",Username.value);   
 localStorage.setItem("email",email.value);   
 localStorage.setItem("Password",Password.value);   
   setTimeout(()=>{
    window.location="index.html"
   },1500)
}
})