function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let qualification = document.getElementById("qualification").value;
    let experience = document.getElementById("experience").value;
    let password = document.getElementById("password").value;
    let gender = document.querySelector('input[name="gender"]:checked');

    let error = document.getElementById("error");

    error.innerHTML = "";

    // Name validation
    if (name === "") {
        error.innerHTML = "Name is required!";
        return false;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        error.innerHTML = "Enter valid email!";
        return false;
    }

    // Phone validation
    let phonePattern = /^[0-9]{10}$/;
    if (!phone.match(phonePattern)) {
        error.innerHTML = "Enter valid 10-digit phone number!";
        return false;
    }

    // Qualification
    if (qualification === "") {
        error.innerHTML = "Select qualification!";
        return false;
    }

    // Experience
    if (experience === "" || experience < 0) {
        error.innerHTML = "Enter valid experience!";
        return false;
    }

    // Gender
    if (!gender) {
        error.innerHTML = "Select gender!";
        return false;
    }

    // Password
    if (password.length < 6) {
        error.innerHTML = "Password must be at least 6 characters!";
        return false;
    }

    alert("Form Submitted Successfully!");
    return true;
}