document.getElementById("form").addEventListener("submit",(e)=>{
  e.preventDefault();

  let num = Number(document.getElementById("num").value);
  let result = document.getElementById("result");

  let number = 0;

  for(let i=1;i<=num;i++){
    number = number + num + "X" + i + "=" +(num*i) + "<br/>";
    console.log(number);
  }

  document.getElementById("result").textContent = "table: " + number ;
});