document.getElementById("form").addEventListener("submit",(e)=>{
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pwd = document.getElementById("pwd").value;
    let age = document.getElementById("age").value;
    let mobile = document.getElementById("mobile").value;

    let result = document.getElementById("result");

    if(name === ""){
        result.textContent = "name is required";
    }else if(email === ""){
        result.textContent = "email is required";
    }else if(pwd.length < 6){
        result.textContent = "password must be at least 6 characters";
    }else if(age<18){
        result.textContent = "enter age is graterthen 17";
    }else if(mobile.length !=10 || isNaN(mobile)){
        result.textContent ="enter valid mobile number";
    }else{
        result.textContent = "";
        alert("Registration Successfull");
    }

});