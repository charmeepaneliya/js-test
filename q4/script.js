document.getElementById("form").addEventListener("submit",(e)=>{
  e.preventDefault();

  let num = document.getElementById("num").value;
  let result = document.getElementById("result");

  let rev = "";

  for(let i=num;i>=1;i--){
    if(i % 2 === 0){
      rev += i + " ";
    }
    
  }
  
  document.getElementById("result").textContent = "reverse: " + rev;
});