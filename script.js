function validateForm() {
    document.getElementById("fullName").innerHTML = "";
    document.getElementById("dateForm").innerHTML = "";
    document.getElementById("sexGF").innerHTML = "";
    document.getElementById("emaIl").innerHTML = "";
    document.getElementById("userName").innerHTML = "";
    document.getElementById("passWord").innerHTML = "";
    document.getElementById("confirMation").innerHTML = "";
    document.getElementById("issues").innerHTML = "";
    document.getElementById("actions").innerHTML = "";
    document.getElementById("submitButton").innerHTML = "";

    let valid = true;
    let name = document.getElementById("name").value;
    if (name.length < 2) {
        document.getElementById("fullName").innerHTML = "Name must be at least 2 characters";
        valid = false;
    }
    let dob = document.getElementById("dob").value;
    if (dob === "") {
        document.getElementById("dateForm").innerHTML = "Birthdate is required";
        valid = false;
    }
    if (dob !== "") {
        let birthDate = new Date(dob);
        let today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();

        if (age < 13) {
            document.getElementById("dateForm").innerHTML = "Must be at least 13 years old";
            valid = false;
        }
    }
    let sex = document.getElementsByName("sex");
    let sexChecked = false;

    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexChecked = true;
        }
    }

    if (!sexChecked) {
        document.getElementById("sexGF").innerHTML = "Please select your sex";
        valid = false;
    }

    let email = document.getElementById("email").value;
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emaIl").innerHTML = "Enter a valid email";
        valid = false;
    }
    let username = document.getElementById("username").value;
    if (username.length < 8 || username.length > 20) {
        document.getElementById("userName").innerHTML = "Username must be 8-20 characters";
        valid = false;
    }

    if (!/^[A-Za-z0-9]+$/.test(username)) {
        document.getElementById("userName").innerHTML = "Only letters and numbers allowed";
        valid = false;
    }
    let password = document.getElementById("password").value;
    if (password.length < 10) {
        document.getElementById("passWord").innerHTML = "At least 10 characters";
        valid = false;
    }
    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
        document.getElementById("passWord").innerHTML = "Must include uppercase, lowercase, and a number";
        valid = false;
    }
    let confirm = document.getElementById("confirmPassword").value;
    if (confirm !== password) {
        document.getElementById("confirMation").innerHTML = "Passwords do not match";
        valid = false;
    }
    let issue = document.getElementById("povertyIssue").value;
    if (issue === "") {
        document.getElementById("issues").innerHTML = "Please select an issue";
        valid = false;
    }
    let actions = document.getElementsByName("actions");
    let checked = false;
    for (let i = 0; i < actions.length; i++) {
        if (actions[i].checked) {
            checked = true;
        }
    }
    if (!checked) {
        document.getElementById("actions").innerHTML = "Select at least one action";
        isValid = false;
    }
    if (isValid) {
        document.getElementById("submitButton").innerHTML = "Form submitted successfully!";
    }
    return valid;
}