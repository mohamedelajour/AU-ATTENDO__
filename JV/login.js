let email=document.querySelector("#email")
let Password=document.querySelector("#Password")
let login=document.querySelector("#Log")

let getemail=localStorage.getItem("email")
let getPassword=localStorage.getItem("Password")

login.addEventListener("click",function(e){
    e.preventDefault()
    if(email.value===""^Password.value===""){
        alert("من فضلك ادخل باقي البيانات")
    }
    else
    {
      if(getemail && getemail.trim()===email.value && getPassword&&getPassword.trim()===Password.value) 
        {  setTimeout(()=>{
            window.location="singl.html"
           },1500)
        }
        else{alert("البيانات خطا")} 
    }
})