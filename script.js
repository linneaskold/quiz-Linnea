//Här under är datan till quizet, alla frågor, alternativ och rätt svar.

//Jag försökte få till så att leaderboard skulle visas och en play again men viste inte hur så det funkar inte.

const quizData = [
    {
        question: "What is the most recent re game that was released?",
        options: ["Re 8", "Requiem", "Re Veronica", "Re 4 remake"],
        correct: 1,
        image: "bilder/re.jpg"
    },

    {
        question: "How many minutes can Albert Wesker spare for you?",
        options: ["4", "12", "8", "7"],
        correct: 3,
        image: "bilder/wesker.jpg"
    },

    {
        question: "What is the name of Ethan Winters wife?",
        options: ["Mia", "Zoe", "Eveline", "Marguerite"],
        correct: 0,
        image: "bilder/mia.jpg"
    },

    {
        question: "Who is not one of the four lords in re 8?",
        options: ["Karl Heisenberg", "Donna Beneviento", "Mother Miranda", "Lady Dimitrescu"],
        correct: 2,
        image:  "bilder/lords.jpg"
    },

    {
        question: "What is the name of the main virus in re5?",
        options: ["T-Veronica virus", "G-virus", "T-virus", "Uroboros"],
        correct: 3,
        image: "bilder/re5.jpg"

    },

    {
        question: "What achievement do you unlock by shooting Mr. X's hat off in Resident Evil 2 Remake?",
        options: ["Hats Off!", "Nice Hat!", "Fashion Police", "Not Today!"],
        correct: 0,
        image: "bilder/mrx.jpg"
    },

];

//dehär under är variabler
// let ändrar datan, 
// const innebär att det aldrig kan ändras

//Håller reda på frågan som spelaren är på
let currentQuestion = 0;

//Håller reda på spelarens poäng
let score = 0;

//Håller reda på spelarens namn
let playerName = "";

//Håller reda på leaderboarden
let Leaderboard = [];

//Denhär funktionen ska starta quizet

function startQuiz() {

    //Hämtar spelarens namn från inputfältet och tar bort eventuella mellanslag i början och slutet
    playerName = document.getElementById("player-name").value.trim();

    //Kollar om spelaren har skrivit in ett namn, om inte så visas en alert
    if (playerName){
        //Döljer startskärmen och visar quizet
        document.getElementById("start").style.display = "none";

        //Visar quizet och laddar första frågan
        document.getElementById("quiz").style.display = "block";
        loadQuestion();
    }
    //Om spelaren inte har skrivit in ett namn så visas en alert
    else{
        alert("Enter your name to start the quiz");
    }
}


//Dehär ska visa frågorna och alternativ
function loadQuestion() {
    const quizElement = document.getElementById("quiz")
    //Hämtar datan för den aktuella frågan
    const questionData = quizData[currentQuestion];
    //Skapar HTML för frågan och alternativen


    //Om frågan har en bild så läggs den till i HTML:en, annars visas bara frågan och alternativen
    let questionHTML = `
        <div class = "question">
            ${questionData.image ? `<img src="${questionData.image}" alt="" class="question-image">`: ""}
            <h2>Question${currentQuestion + 1 }:</h2>
            <p>${questionData.question}</p>
            <div class = "options">
    `;

    questionData.options.forEach((option, index) => {

        //Skapar en knapp för varje alternativ och lägger till en onclick-event som kallar på checkAnswer-funktionen med indexet för det valda alternativet

        //Kollar om det valda alternativet är rätt eller fel
        questionHTML += `
            <button onclick="checkAnswer(${index})">${option}</button>
        `;
        
    });

    questionHTML += `
            </div>
        </div>
    `;
    quizElement.innerHTML = questionHTML;

}

//Dehär ska kolla om spelaren har valt rätt alternativ och uppdatera poängen
function checkAnswer(selectedIndex) {
    //Hämtar datan för den aktuella frågan och alla knappar för alternativen
    const questionData = quizData[currentQuestion];
    const buttons = document.querySelectorAll(".options button");

    //Kollar om det valda alternativet är rätt eller fel och ändrar bakgrundsfärgen på knapparna
    buttons.forEach((button, index) => {
        button.disabled = true;
        if (index === questionData.correct) {
            button.style.backgroundColor = "green";
        }else if(index === selectedIndex){
            button.style.backgroundColor = "red";
        }
    });

    //Uppdaterar poängen om spelaren valde rätt alternativ
    if (selectedIndex === questionData.correct){
        score++;
    }
//Går vidare till nästa fråga efter 1,5 sekunder, eller visar resultatet om det var sista frågan
    currentQuestion++;
    if (currentQuestion < quizData.length){
        setTimeout(loadQuestion, 1500);
    }else{
        setTimeout(showResults, 1500);
    }
}

//Dehär ska visa resultatet och leaderboarden
function showResults() {
    const quizElement = document.getElementById("quiz");
    const resultElement = document.getElementById("results");

    //Det ska dölja quizet och visa resultatet, samt uppdatera leaderboarden
    quizElement.style.display = "none";
    resultElement.style.display = "block";
    resultElement.innerHTML = `${playerName}, your score is ${score} out of ${quizData.length}`;
    updateLeaderboard();
    showLeaderboard();
}
//Dehär ska uppdatera leaderboarden med spelarens namn och poäng, samt sortera den i fallande ordning
function updateLeaderboard() {
    Leaderboard.push({ name: playerName, score: score });
    Leaderboard.sort((a, b) => b.score - a.score);
}
//Dehär ska visa leaderboarden i HTML:en
function showLeaderboard() {
    const leaderboardElement = document.getElementById("Leaderboard");
    leaderboardElement.style.display = "block";

    let leaderboardHTML = `
        <h2>Leaderboard</h2>
        <table>
            <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Score</th>
            </tr>
    `;
//Det ska loopa igenom leaderboarden och lägga till varje spelares namn och poäng i tabellen
    Leaderboard.forEach((player, index) => {
        leaderboardElement += `
            <tr>
                <td>${index + 1}</td>
                <td>${player.name}</td>
                <td>${player.score}</td>
            </tr>
        `;
    });

    //Det ska lägga till en knapp för att starta om quizet
    leaderboardHTML += `
    </table>
    <button onclick="restartQuiz()">Play again!</button>
    `;
    leaderboardElement.innerHTML = leaderboardHTML;
}
//Dehär ska starta om quizet och nollställa alla variabler
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    playerName = "";
    document.getElementById("Leaderboard").style.display = "none";
    document.getElementById("results").style.display = "none";
    document.getElementById("start").style.display = "block";
    document.getElementById("player-name").value = "";
    document.getElementById("quiz").style.display = "none";
}
//Dehär ska starta quizet när sidan laddas
window.onload = function() {
    restartQuiz();
    Leaderboard = [];
};

