// BIDSPIRIT VISITOR COUNTER

document.addEventListener("DOMContentLoaded", function () {

    var counter = document.getElementById("visitorCount");

    if (!counter) {
        return;
    }

    var visitors = Number(localStorage.getItem("bidSpiritVisitors")) || 0;

    visitors++;

    localStorage.setItem("bidSpiritVisitors", visitors);

    counter.textContent = visitors;

});
// BIDSPIRIT LIVE DATE & TIME

function updateLiveInfo() {

    var now = new Date();

    var date = now.toLocaleDateString("en-PK", {
        timeZone: "Asia/Karachi",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    var time = now.toLocaleTimeString("en-PK", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    document.getElementById("liveDate").textContent = date;
    document.getElementById("liveTime").textContent = time;
}

document.addEventListener("DOMContentLoaded", function () {
    updateLiveInfo();
    setInterval(updateLiveInfo, 1000);
});
document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("subscribeForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (typeof Swal !== "undefined") {
            Swal.fire({
                title: "Thank You!",
                text: "Welcome to BidSpirit!",
                icon: "success",
                confirmButtonColor: "#c7a669",
                width: "90%",
                padding: "20px"
            });
        } else {
            alert("Thank you for subscribing!");
        }

        form.reset();
    });

});