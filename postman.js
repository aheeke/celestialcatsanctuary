"use strict";

function getCats () {
    // hold the postman url for mock server
    let myEndpoint = "https://b512df06-31ee-407e-8123-d56df2c313d2.mock.pstmn.io/cats";

    // variable for the API call
    let endpoint = `${myEndpoint}`;

    // creates the XMLHttpRequest object
    let xhr = new XMLHttpRequest();

    // an event listener for the load event on the XMLHttpRequest object
    xhr.addEventListener("load", function (data) {
        if (this.status === 200) {
            // displays the cats if successful response
            displayCats(this.response);
        } else {
            // display an error message for all other cases
            document.getElementById("current").innerHTML = "<p>An error was encountered with your call to Postman. Check your endpoint and try again.</p>"
        }
    });

    // expected response type
    xhr.responseType = "json";

    // open a connect to the endpoint
    xhr.open("GET", endpoint);

    // send the request to the server
    xhr.send();
}

function displayCats (data) {
    console.log(data);

    // creates the string variable
    let string = "";

    // cycles through the cats and displays them to the screen
    for (let cat of data) {
        string +=
            `<section>
                <img src="${cat.image}" alt="${cat.alt}">
                <h3>${cat.name}</h3>
                <p>Age: ${cat.age}<br>
                Gender: ${cat.gender}</p>
                </section>`
    }
    document.getElementById("current").innerHTML += string;
}

// event handlers
$(function () {
    getCats();
});
