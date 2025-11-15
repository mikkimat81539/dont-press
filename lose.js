// If I click on try again or exit button
    // Change Text to YOU IDIOT, NO BUTTONS


// If I click exit than close tab

const startBtn = document.getElementById("againbtn")
const exitBtn = document.getElementById("exitbtn")

let openedWindow

startBtn.addEventListener("click", btnAction)
startBtn.addEventListener("animationend", hoverAction)
exitBtn.addEventListener("click", windowClose)

function btnAction() {
    document.getElementById("loser").innerHTML = 'YOU IDIOT, NO BUTTONS >:['
}

function hoverAction() {
    mainMenu = window.open("main_menu.html", "_self")
}

function windowClose() {
    window.close()
}