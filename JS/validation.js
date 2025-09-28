function validationForm() {
    let name = document.getElementById("name-data").value;
    let email = document.getElementById("email-data").value;
    let password = document.getElementById("password-data").value;
    let confirm = document.getElementById("conf-password-data").value;
    let dob = document.getElementById("dob-data").value;
    let address = document.getElementById("address-data").value;
    let checkbox = document.getElementById("agreement").checked;
    let gender = document.querySelector('input[name="gender"]:checked');

    let name_check = false;
    let email_check = false;
    let password_check = false;
    let confirm_check = false;
    let dob_check = false;
    let address_check = false;
    let checkbox_check = false;
    let gender_check = false;

    if (name.length < 5) {
        document.getElementById("error-name").innerHTML = "Name must be more than 5 characters";
    } else {
        document.getElementById("error-name").innerHTML = "";
        name_check = true;
    }

    if (!email.endsWith("@gmail.com")) {
        document.getElementById("error-email").innerHTML = "Email must end with @gmail.com";
    } else {
        document.getElementById("error-email").innerHTML = "";
        email_check = true;
    }

    if (!alphanumeric(password)) {
        document.getElementById("error-password").innerHTML = "Password must be alphanumeric";
    } else {
        document.getElementById("error-password").innerHTML = "";
        password_check = true;
    }

    if (confirm !== password) {
        document.getElementById("error-conf-password").innerHTML = "Confirm password must be the same as password";
    } else {
        document.getElementById("error-conf-password").innerHTML = "";
        confirm_check = true;
    }

    if (new Date(dob) > new Date()) {
        document.getElementById("error-dob").innerHTML = "Date of birth must not exceed the current date";
    } else {
        document.getElementById("error-dob").innerHTML = "";
        dob_check = true;
    }

    if (address.length < 5) {
        document.getElementById("error-address").innerHTML = "Address must be more than 5 characters";
    } else {
        document.getElementById("error-address").innerHTML = "";
        address_check = true;
    }

    if (!gender) {
        document.getElementById("error-gender").innerHTML = "You must select a gender";
    } else {
        document.getElementById("error-gender").innerHTML = "";
        gender_check = true;
    }

    if (!checkbox) {
        alert("You must agree to the EULA");
    } else {
        checkbox_check = true;
    }

    if (name_check && email_check && password_check && confirm_check && dob_check && address_check && gender_check && checkbox_check) {
        window.location.href="home.html";
    } else {
        alert("You must fill out all of the data");
    }
}

function alphanumeric(password) {
    let isAlpha = false;
    let isNumeric = false;
    for (let i = 0; i < password.length; i++) {
        if (isNaN(password[i])) {
            isAlpha = true;
        } else {
            isNumeric = true;
        }
    }
    return isAlpha && isNumeric;
}
