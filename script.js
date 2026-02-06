function makeCall() {
    let num = document.getElementById("number").value;

    if (num === "" || isNaN(num)) {
        alert("Enter valid emergency number");
        return;
    }

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (pos) {
            let lat = pos.coords.latitude;
            let lon = pos.coords.longitude;

            let message =
                "🚨 WOMEN SAFETY SOS ALERT 🚨\n" +
                "I am UNSAFE and need immediate help.\n" +
                "My location:\n" +
                "https://www.google.com/maps?q=" + lat + "," + lon;


            window.location.href = "tel:" + num;


            setTimeout(function () {
                window.location.href =
                    "sms:" + num + "?body=" + encodeURIComponent(message);
            }, 4000);
        });
    }
}
