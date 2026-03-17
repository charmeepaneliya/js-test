document.getElementById("form").addEventListener("submit",(e)=>{
  e.preventDefault();

  let num = Number(document.getElementById("num").value);

  let result = document.getElementById("result");
  
  
  if(num>0){
    result.textContent = "number is positive";
  }else if(num<0){
    result.textContent = "number is nagative";
  }else{
    result.textContent = "number is Zero";
  }

  // document.getElementById("result").textContent = "result: " + result;

  // result.textContent = "result: " + result;
});