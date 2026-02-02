// Get elements from the HTML
const contactForm = document.getElementById("contactForm");
const fullname = document.getElementById("fullname");
const phone = document.getElementById("phone");
const textarea= document.getElementById("message ")
const submit= document.getElementById("submit")
const email= document.getElementById("email")


window.onload = function () {
    fullname.value = localStorage.getItem("fullname") 
    phone.value = localStorage.getItem("phone") 
    email.value = localStorage.getItem("email") 
    message.value=this.localStorage.getItem("message")
  };

  // XOGTA KEYDI
  fullname.addEventListener("input", () => {
    localStorage.setItem("fullname", fullname.value);
  });

  phone.addEventListener("input", () => {
    localStorage.setItem("phone", phone.value);
  });

  email.addEventListener("input", () => {
    localStorage.setItem("email", email.value);
    
  });
   message.addEventListener("input", () => {
    localStorage.setItem("message", message.value);
    
  });
  

  




//form validation
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

// fullName validation

fullname.addEventListener("input", (event) => {
    name1 = event.target.value;
    if (name1.length >= 3 && name1.length <= 15) {
        fullname.style.border = "5px solid green";
    }
    else{
        fullname.style.border = "5px solid red";
    }
})

// phone validition

phone.addEventListener("input", (event) => {
  phoneN = event.target.value;

if (phoneN >= 680000000 && phoneN <= 689999999) {
    phone.style.border = "5px solid green";
  } else {
    phone.style.border = "5px solid red";
  }
});









// submit  validation

submit.addEventListener("click", ()=>{
  if(name1 && phone ){
    alert("successfully registred")
  }else{
    alert("something wrong")
  }
  
})



 
 