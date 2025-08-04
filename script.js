
setInterval(() => {
        d = new Date();
        let mm = d.getMinutes();
        thour = d.getHours() *30 + mm/2;
        tminute = d.getMinutes() *6;
        tsecond = d.getSeconds() *6;

        document.getElementById("second-line").style.transform="rotate("+ tsecond + "deg)";
        document.getElementById("minute-line").style.transform="rotate("+ tminute + "deg)";
        document.getElementById("hour-line").style.transform="rotate("+ thour + "deg)";

}, 1000);