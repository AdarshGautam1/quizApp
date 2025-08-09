const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const question = document.getElementById('question');
const answerContainer = document.getElementById('answer-container');
const currentQue = document.getElementById('current-que');
const finalScore = document.getElementById('final-score');
const resultScreen = document.getElementById('result-screen');
const totalQue = document.getElementById('total-que');
const totalFinal = document.getElementById('total-final');
const restartBtn = document.getElementById('restart');
const feedBack = document.getElementById('feedback');

let questions = [];
let currentIndexQue = 0;
let score = 0;

async function loadQuestions() {
    try {
        const res = await fetch("https://opentdb.com/api.php?amount=5&category=18&difficulty=easy&type=multiple");
        const data = await res.json();
        
        questions = data.results.map(q => {
            const allOptions = [...q.incorrect_answers, q.correct_answer];
            allOptions.sort(() => Math.random() - 0.5);
            return {
                question: q.question,
                options: allOptions,
                answer: q.correct_answer
            };
        });
    } catch (err) {
        console.error("Error fetching questions:", err);
    }
}

startBtn.addEventListener("click", async () => {
    await loadQuestions(); 
    startQuiz();
});

function startQuiz() {
    currentIndexQue = 0;
    currentQue.textContent = currentIndexQue + 1;
    startScreen.classList.remove('active');
    questionScreen.classList.add('active');
    showQuestions();
}

function showQuestions() {
    answerContainer.innerHTML = '';
    currentQue.textContent = currentIndexQue + 1;
    totalQue.textContent = questions.length;
    const currentQuestion = questions[currentIndexQue].question;
    question.innerHTML = currentQuestion; 
    questions[currentIndexQue].options.forEach((opt) => {
        const button = document.createElement("button");
        button.classList.add('opt-btn');
        button.textContent = opt;
        button.addEventListener('click', nextQuestion);
        answerContainer.appendChild(button);
    });
}

function nextQuestion(e) {
    const selectBtn = e.target;
    if (selectBtn.textContent === questions[currentIndexQue].answer) {
        score++;
    }
    currentIndexQue++;
    if (currentIndexQue < questions.length) {
        showQuestions();
    } else {
        showResult();
    }
}

function showResult() {
    questionScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScore.textContent = score;
    totalFinal.textContent = questions.length;

    if (score < 3) {
        feedBack.textContent = 'Padh le bsdk';
    } else if (score > 2 && score < 5) {
        feedBack.textContent = 'Badhiya hai';
    } else {
        feedBack.textContent = 'Gand phad padhayi chalu hai';
    }
}

restartBtn.addEventListener('click', restartQuiz);

async function restartQuiz() {
    score = 0;
    resultScreen.classList.remove('active');
    await loadQuestions();
    startQuiz();
}
