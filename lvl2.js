// When space bar is pressed go to lose page
// When hovering over space bar change body background color

const spaceKey = document.getElementById("spaceKey")
const lvlBox = document.getElementById("lvlBox")

spaceKey.addEventListener("mouseover", showAction)

lvlBox.addEventListener("click", loseAction)

lvlBox.addEventListener("animationend", spaceHovering)
lvlBox.addEventListener("blur", function stopAnimation(){});
lvlBox.addEventListener("focus", function startAnimation(){});


function loseAction() {
    window.loselvl = window.open("lose.html", "_blank")
    window.loselvl = window.close()
}



function showAction() {
    document.body.style.backgroundColor = "white"
    document.getElementById("myPara").style.color = "black"
    document.getElementById("Para").style.color = "black"
    document.getElementById("lvl2Text").style.color = "black"
    spaceKey.style.color = "black"

}

function spaceHovering() {
    window.levelPage = window.open("win.html", "_self")
    window.levelPage = window.close()
}