// 1. Questions Array: Stores questions, options, and the correct answer
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color"
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<js>", "<script>", "<javascript>", "<link>"],
        answer: "<script>"
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: [
            "msg('Hello World');",
            "alertBox('Hello World');",
            "alert('Hello World');",
            "msgBox('Hello World');"
        ],
        answer: "alert('Hello World');"
    },
    {
        question: "Which symbol is used for comments in CSS?",
        options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"],
        answer: "/* comment */"
    }
];

// Global Variables
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

// DOM Elements
const questionNumberEl = document.getElementById("question-number");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackEl = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const quizSection = document.getElementById("quiz-section");
const scoreFooter = document.getElementById("score-footer");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

// 2. shuffleQuestions(): Randomly shuffles the questions array
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

// 3. startTimer(): Sets a countdown timer for each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timerEl.textContent = "Time Left: " + timeLeft + "s";

    timerInterval = setInterval(function () {
        timeLeft--;
        timerEl.textContent = "Time Left: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

// Helper function when timer reaches 0
function handleTimeOut() {
    if (!answered) {
        answered = true;
        const correctAnswer = questions[currentQuestionIndex].answer;
        feedbackEl.textContent = "Time's up! The correct answer is: " + correctAnswer;
        feedbackEl.className = "feedback incorrect";
        disableOptions();
        submitBtn.style.display = "none";
        nextBtn.style.display = "inline-block";
    }
}

// 4. displayQuestion(): Displays the current question and answer options
function displayQuestion() {
    answered = false;
    feedbackEl.textContent = "";
    feedbackEl.className = "feedback";
    submitBtn.style.display = "inline-block";
    nextBtn.style.display = "none";

    const currentQ = questions[currentQuestionIndex];
    questionNumberEl.textContent = "Question " + (currentQuestionIndex + 1) + " of " + questions.length;
    questionTextEl.textContent = currentQ.question;

    // Clear previous options
    optionsContainerEl.innerHTML = "";

    // Create radio buttons for each option
    currentQ.options.forEach(function (option) {
        const label = document.createElement("label");
        label.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quiz-option";
        radio.value = option;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));
        optionsContainerEl.appendChild(label);
    });
}

// Disable radio inputs after answering
function disableOptions() {
    const radios = document.querySelectorAll('input[name="quiz-option"]');
    radios.forEach(function (radio) {
        radio.disabled = true;
    });
}

// 5. checkAnswer(): Checks whether the selected answer is correct and updates score
function checkAnswer() {
    const selectedOption = document.querySelector('input[name="quiz-option"]:checked');

    if (!selectedOption) {
        alert("Please select an answer before submitting!");
        return;
    }

    clearInterval(timerInterval);
    answered = true;
    disableOptions();

    const userAnswer = selectedOption.value;
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (userAnswer === correctAnswer) {
        score++;
        feedbackEl.textContent = "Correct! Well done.";
        feedbackEl.className = "feedback correct";
    } else {
        feedbackEl.textContent = "Incorrect! The correct answer is: " + correctAnswer;
        feedbackEl.className = "feedback incorrect";
    }

    submitBtn.style.display = "none";
    nextBtn.style.display = "inline-block";
}

// 6. nextQuestion(): Moves to the next question, resetting timer and updating score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        // End of quiz: show final score in footer
        quizSection.style.display = "none";
        scoreFooter.style.display = "block";
        finalScoreEl.textContent = "Your Final Score: " + score + " / " + questions.length;
    }
}

// 7. startQuiz(): Shuffles questions, displays first question, and starts timer
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizSection.style.display = "block";
    scoreFooter.style.display = "none";

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Run quiz when page loads
startQuiz();