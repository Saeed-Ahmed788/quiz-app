// Quiz Data

let quiz = [

{
    question: "What is HTML?",

    options: [
        "Programming Language",
        "Markup Language",
        "Database",
        "Browser"
    ],

    answer: "Markup Language"
},

{
    question: "Which tag is used for paragraph?",

    options: [
        "h1",
        "p",
        "img",
        "table"
    ],

    answer: "p"
},

{
    question: "Which keyword is used to declare a variable?",

    options: [
        "let",
        "echo",
        "print",
        "value"
    ],

    answer: "let"
},

{
    question: "Which symbol is used for ID selector?",

    options: [
        ".",
        "#",
        "*",
        "$"
    ],

    answer: "#"
},

{
    question: "JavaScript is used to make website?",

    options: [
        "Dynamic",
        "Offline",
        "Heavy",
        "Broken"
    ],

    answer: "Dynamic"
}

];

// Variables

let currentQuestion = 0;
let score = 0;

let question = document.getElementById("question");
let options = document.getElementById("options");
let nextBtn = document.getElementById("nextBtn");
let submitBtn = document.getElementById("submitBtn");
let result = document.getElementById("result");

// Show Question

function showQuestion(){

    question.innerText = quiz[currentQuestion].question;

    options.innerHTML = "";

    for(let i=0; i<quiz[currentQuestion].options.length; i++){

        options.innerHTML += `
        <label>
            <input type="radio" name="answer" value="${quiz[currentQuestion].options[i]}">
            ${quiz[currentQuestion].options[i]}
        </label>
        `;
    }

    if(currentQuestion == quiz.length - 1){
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline";
    }

}

showQuestion();

// Next Button

nextBtn.addEventListener("click", function(){

    let selected = document.querySelector('input[name="answer"]:checked');

    if(selected == null){
        alert("Please select an option");
        return;
    }

    if(selected.value == quiz[currentQuestion].answer){
        score++;
    }

    currentQuestion++;

    showQuestion();

});

// Submit Button

submitBtn.addEventListener("click", function(){

    let selected = document.querySelector('input[name="answer"]:checked');

    if(selected == null){
        alert("Please select an option");
        return;
    }

    if(selected.value == quiz[currentQuestion].answer){
        score++;
    }

    question.innerHTML = "";
    options.innerHTML = "";

    submitBtn.style.display = "none";
    nextBtn.style.display = "none";

    result.innerHTML = "Your Score : " + score + " / " + quiz.length;

});