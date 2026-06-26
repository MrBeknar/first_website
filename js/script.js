function sayHello() {
   alert("Привет! Добро пожаловать на мой сайт!");
}

function changeWelcomeText() {
    document.getElementById("welcome-text").textContent = "Приветствую тебя на моем сайте!";
}
function changeWelcomeText() {
    let welcomeTextElement = document.getElementById("welcome-text");
if (welcomeTextElement.textContent === "Приветствую тебя на моем сайте!") {
    welcomeTextElement.textContent = "Рад тебя видеть!";
} else {
    welcomeTextElement.textContent = "Приветствую тебя на моем сайте!";
}
}

let isOrange = false; 

function toggleBackgroundColor() {
        if (isOrange === false) {
            document.body.style.backgroundColor = "orange";
            isOrange = true;
        } else {
            document.body.style.backgroundColor = "lightblue";
            isOrange = false;
        }
}

 





function showHobby() {
    document.getElementById("hobbyText").style.display = "block";
}

function toggleHobby() {
    let hobbyText = document.getElementById("hobbyText");

    if (hobbyText.style.display === "none") {
        hobbyText.style.display = "block";
} 
else {
        hobbyText.style.display = "none";
    }
}

