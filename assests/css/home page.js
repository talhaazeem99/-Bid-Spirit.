document.getElementById("welcomeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("userName").value.trim();

    let message = document.getElementById("welcomeMessage");

    if (name === "") {
        message.innerHTML = "Please enter your name first!";
    } 
    else {
        message.innerHTML = "Welcome to BidSpirit, " + name + "!";
    }

});


// BIDSPIRIT VISITOR COUNTER

// document.addEventListener("DOMContentLoaded", function () {

//     var counter = document.getElementById("visitorCount");

//     if (!counter) {
//         return;
//     }

//     var visitors = Number(localStorage.getItem("bidSpiritVisitors")) || 0;

//     visitors++;

//     localStorage.setItem("bidSpiritVisitors", visitors);

//     counter.textContent = visitors;

// });