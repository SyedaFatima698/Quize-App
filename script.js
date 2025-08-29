const questions = [
    {
        question: "Who is the pervious prime minister of Pakistan?",
        answers: [
            { text: "Shahbaz Sharee", correct: false},
            { text: "Mariyam Nawaz", correct: false},
            { text: "Imran Khan", correct: true},
            { text: "Asif Ali Zardari", correct: false},
        ]
    },
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false},
            { text: "Blue Whale", correct: true},
            { text: "Elephant", correct: false},
            { text: "Snake", correct: false},
        ]
    },
    {
        question: "What is the captical of Pakistan?",
        answers: [
            { text: "Karachi", correct: false},
            { text: "Islamabad", correct: true},
            { text: "Lahore", correct: false},
            { text: "Guzrawala", correct: false},
        ]
    },
    {
        question: "What is the famous food of Karachi?",
        answers: [
            { text: "Biryani", correct: true},
            { text: "Haleem", correct: false},
            { text: "Delhi Nihari", correct: false},
            { text: "Seekh Kabab", correct: false},
        ]
    },
];

const questionElement = document.getElementById("question");
const answersButtons = document.getElementById("answer-btn");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuize(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){

    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answersButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    }

    )
}

function resetState(){
    nextButton.style.display = "none";
    while(answersButtons.firstChild){
        answersButtons.removeChild(answersButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answersButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You score ${score} out of ${questions.length}`;
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block";

}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", () =>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuize();
    }
})

startQuize();

