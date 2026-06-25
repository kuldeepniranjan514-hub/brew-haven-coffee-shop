function orderNow() {
    alert("Thank you for choosing Brew Haven Coffee!\nYour order request has been received.");
}

document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("Please fill all the fields.");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you! Your message has been sent successfully.");

    document.getElementById("contactForm").reset();

});