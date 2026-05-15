const form = document.getElementById("contactForm");

if(form){

    form.addEventListener("submit", function(event){

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if(name === "" || email === "" || message === ""){

            formMessage.innerHTML = "Please fill all fields.";

            formMessage.style.color = "red";

            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if(!email.match(emailPattern)){

            formMessage.innerHTML = "Enter a valid email.";

            formMessage.style.color = "red";

            return;
        }

        formMessage.innerHTML = "Message sent successfully!";

        formMessage.style.color = "green";

        form.reset();

    });

}