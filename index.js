let rezultat = document.querySelector(".rezultat")
let butoane = document.querySelectorAll(".buton")
let semn = true
butoane.forEach(buton=>{
  buton.addEventListener("click",function(){
    if (rezultat.textContent==="0"){
      rezultat.textContent=""
    }
    if (buton.textContent==="="){

      rezultat.innerHTML=eval(rezultat.innerHTML)
    }
    else if (buton.textContent==="C"){
      rezultat.innerHTML="0"
      
    }
   
    

    else{
      if (buton.textContent!=="+" && buton.textContent!=="-" && buton.textContent!=="*" && buton.textContent!=="/"){
        semn=false
      }
      if (!semn){
        rezultat.innerHTML+=buton.textContent
      }
      
    }
    if (buton.textContent==="+"||buton.textContent==="-"||buton.textContent==="*"||buton.textContent==="/"){
      semn=true
    }
    
  })
})