let email = document.querySelector('#email');
let password = document.querySelector('#password');
let form = document.querySelector('form');

form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    let isvalid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const PasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    let emailans=emailRegex.test(email.value);
    let passwordans=PasswordRegex.test(password.value);

    if(!emailans){
        document.querySelector("#emailError").textContent = "Please enter a valid email address.";
        isvalid = false;
    }
    if(!passwordans){
        document.querySelector("#passwordError").textContent = "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.";
        isvalid = false;
    }

    if(isvalid){
        alert("Form submitted successfully!");
        form.submit();
    }

});   