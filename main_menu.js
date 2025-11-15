// If I click animation stops

const startBtn = document.getElementById("startbtn")

startBtn.addEventListener("click", btnAction)

startBtn.addEventListener("animationend", hoverAction)

startBtn.addEventListener("blur", function stopAnimation(){});
startBtn.addEventListener("focus", function startAnimation(){});


function btnAction() {
    // window.location.href = "lose.html"
    window.openedWindow = window.open("lose.html", "_blank");
    window.openedWindow = window.close();
}

function hoverAction() {
    levelOne = window.open("lvl1.html", "_self")
}