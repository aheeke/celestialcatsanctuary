"use strict";

function createUser (e) {
    // prevent the default form submission
    e.preventDefault();

    // form input variables
    let fNameInput = document.getElementById("first-name");
    let lNameInput = document.getElementById("last-name");
    let emailInput = document.getElementById("my-email");

    // removes previous errors
    document.querySelectorAll(".error-mess").forEach(span => span.display = "none");
    document.querySelectorAll("input").forEach(input => input.classList.remove("errorInput"));

    // to track the validity of the form
    let isValid = true;

    // validate the inputs in the form
    if (fNameInput.value.trim() === "") {
        fNameInput.previousElementSibling.style.display = "block";
        isValid = false;
    }
    if (lNameInput.value.trim() === "") {
        lNameInput.previousElementSibling.style.display = "block";
        isValid = false;
    }
    if (emailInput.value.trim() === "") {
        emailInput.previousElementSibling.style.display = "block";
        isValid = false;
    }

    // if the form is valid, create an object, store it, and display it
    if (isValid) {
        let user = {
            firstName: fNameInput.value,
            lastName: lNameInput.value,
            email: emailInput.value
        }

        // stringify the JSON
        let userString = JSON.stringify(user);

        // write it to local storage with a key
        localStorage.setItem("newUser", userString);

        // display the user on the screen
        displayUser();

        // reset form
        fNameInput.value = "";
        lNameInput.value = "";
        emailInput.value = "";
    }
}

function displayUser () {
    // check if a user object is in storage
    if (localStorage.getItem("newUser")) {
        // grab the paragraph where we'll display output
        let outputP = document.getElementById("objectDisplay");

        // start a string for building output
        let output = "";

        // grab the user from stoage
        let userString = localStorage.getItem("newUser");

        // parse string into JSON
        let user = JSON.parse(userString);

        output += `Welcome Back!<br>
                    ${user.firstName} ${user.lastName}<br>
                    ${user.email}`;
        
        // display object to the page
        outputP.innerHTML = output;
    }
}

// Event Listeners 
$(function  () {
    displayUser();

    document.getElementById("my-submit").addEventListener("click", createUser);
});
