# DO NOT PRESS A SINGLE BUTTON
- MAIN MENU
- LVL 1: Button in middle, user cannot press it
- LVL 2: Press Space Key (Player Loses if they press a key)
- LVL 3: Type "Hello World" and press Enter
- LVL 4: Be redirected to a Pop Up (You lose if you press the buttons on the pop up)


**FUNCTIONALITY FOR MAIN MENU**
- HTML: Title: DO NOT THE PRESS THE BUTTONS
- Have a picture of a button at the bottom of the text
    - BUTTON should have text that says START
        - If player presses start button they lose
            - Display a screen that says "YOU LOSE"
        - Have player wait certain number of secs before changing pages

- JS: If button is clicked remove shadow and go to YOU LOSE page
    - Have START button load and go to LVL1

**FUNCTIONALITY FOR LOSES**
- HTML: YOU LOSE, have button that says "TRY AGAIN"
- CSS: Have black background, white text in pixels
- JS: If button is pressed go to main menu page
    - Have button load and go to MAIN MENU
    - EXIT BUTTON closes tab
    
- You can only close tabs/windows that were opened by JavaScript using window.open().

- You cannot close a tab that the user opened manually in most modern browsers (Chrome, Firefox, etc.).

**FUNCTIONALITY FOR WIN**
- HTML: YOU WIN, have button that says "PLAY AGAIN"
- CSS: Have yellow background, black text in pixels
- JS: If button is pressed go to main menu page

**FUNCTIONALITY FOR LVL 1**
- HTML, CSS: Have a black screen display LEVEL 1
- HTML: Create red BUTTON
- CSS: add Orange Background
- JS: Button functionality
    - If button is pressed than you lose
    - If button is not pressed move to next page

**FUNCTIONALITY FOR LVL 2**
- HTML, CSS: Have a black screen display LEVEL 2
- HTML: Press the SPACE Bar
- JS: Detect key inputs
    - if user presses Space Bar than you lose
    - if user waits move to next screen

**FUNCTIONALITY FOR LVL 3**
- HTML, CSS: Have a black screen display LEVEL 3
- HTML: Create a Pop up ad (warning)
- JS: if user closes the ad than they lose