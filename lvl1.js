// go to new html when hover
// Go to you lose when pressed

const lvlbtn = document.getElementById("lvl1BTN")

lvlbtn.addEventListener("click", levelAction)
lvlbtn.addEventListener("animationend", hoverAction)

lvlbtn.addEventListener("blur", function stopAnimation(){});
lvlbtn.addEventListener("focus", function startAnimation(){});

function levelAction() {
    window.level1 = window.open("lose.html", "_blank")
    window.level1 = window.close();
}

function hoverAction() {
    levelOne = window.open("lvl2.html", "_self")
}