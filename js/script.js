document.getElementById("bookingForm").addEventListener("submit", function(event){

    event.preventDefault();

    let fullname=document.getElementById("fullname").value;

    let email=document.getElementById("email").value;

    let phone=document.getElementById("phone").value;

    if(fullname==="" || email==="" || phone===""){

        alert("Please complete all required fields.");

    }

    else{

        alert("Thank you! Your booking request has been received.");

    }

});const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(event){

event.preventDefault();

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let message=document.getElementById("message").value;

if(name===""||email===""||message===""){

alert("Please fill in all fields.");

}

else{

alert("Your message has been sent successfully!");

contactForm.reset();

}

});

}
