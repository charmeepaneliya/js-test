document.getElementById("form").addEventListener("submit",(e)=>{
  e.preventDefault();

  let num = Number(document.getElementById("num").value);
  let result = document.getElementById("result");

  let rev = "";

  for(let i=num.length-1;i>=0;i--){
    if(num % 2 === 0){
      rev += rev(num[i]);
    }
    
  }
  
  document.getElementById("result").textContent = "reverse: " + rev;
});