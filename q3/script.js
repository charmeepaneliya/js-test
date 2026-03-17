document.getElementById("form").addEventListener("submit",(e)=>{
  e.preventDefault();

  let num = document.getElementById("num").value;
  let result = document.getElementById("result");

  let number = "";

  for(let i=1;i<=10;i++){
    number = number + num + " X " + i + " = " +(num*i) + " <br> ";
    console.log(number);
  }

  document.getElementById("result").innerHTML = "table:<br> " + number ;
});