// Assesing the Dom element.

const btnAgain = document.querySelector(".again");
const btnCheck = document.querySelector(".check");
const message = document.querySelector(".message");
const number = document.querySelector(".number");
const body = document.querySelector("body");
const userGuess = document.querySelector(".guess");
const scorelist = document.querySelector(".score");
const highscorelist = document.querySelector(".highscore");




// Generating a random number.
let secretnumber = Math.floor(Math.random() * 20) + 1;
console.log(secretnumber);

// Score and HighScore
let score = 20;
let Highscore = 0;
scorelist.textContent = score;


// Adding event listner to the button
btnCheck.addEventListener('click', () => {
    

    // Converting user guess input to a number. 
    const userGuess = Number(document.querySelector(".guess").value);







    if (!userGuess || userGuess < 0 || userGuess > 20) {
        message.textContent = "Enter number between 1-20"
    }
    else if (userGuess === secretnumber) {
        message.textContent = "Its Right Buddy 👌"
        number.textContent = userGuess;
        body.style.backgroundColor = 'green';

        highscorelist.textContent = score;




    }
    else if (userGuess > secretnumber) {
        message.textContent = "To High🍺 Buddy";
//      setting score not to be in nagative value
        if (score > 0) {
            scorelist.textContent = score--
            scorelist.textContent = score;
        }
        
        else if (score == 0) {
            message.textContent = "Game over!!!"
        }
    }

    else {
        message.textContent = "To low👇 Buddy";
        if (score > 0) {
            scorelist.textContent = score--
            scorelist.textContent = score
        }
        else if (score == 0) {
            message.textContent = "Game over!!!"
        }
    }



})

// Adding eventlistner to Again button to restart everything
btnAgain.addEventListener('click', () => {

    message.textContent = "Start guessing..."
    number.textContent = "?"
    body.style.backgroundColor = "#222"
    userGuess.value = ""
    secretnumber = Math.floor(Math.random() * 20) + 1;
    console.log(secretnumber);
    score = 20;
    scorelist.textContent = score






})


