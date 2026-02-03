const quizData = [
    {
        question: "Which array method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
    },
    {
        question: "What is the correct way to declare a variable in JavaScript?",
        options: ["var name = 'John'", "variable name = 'John'", "v name = 'John'", "declare name = 'John'"],
        answer: 0
    },
    {
        question: "Which method is used to select an element by its ID in the DOM?",
        options: ["getElementById()", "getElementsByClassName()", "querySelector()", "getElementByTagName()"],
        answer: 0
    },
    {
        question: "What does the '===' operator do in JavaScript?",
        options: ["Checks for equality without type coercion", "Checks for equality with type coercion", "Assigns a value", "Compares two arrays"],
        answer: 0
    },
    {
        question: "Which array method creates a new array with elements that pass a test?",
        options: ["filter()", "map()", "forEach()", "reduce()"],
        answer: 0
    },
    {
        question: "What is the purpose of 'addEventListener' in JavaScript?",
        options: ["To add event handlers to elements", "To create new elements", "To remove elements", "To style elements"],
        answer: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

function loadQuestion() {
    const question = quizData[currentQuestionIndex];
    
    document.getElementById('question-container').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const nextBtn = document.getElementById('next-button');
    nextBtn.disabled = true;
    answerSelected = false;
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.addEventListener('click', function() {
            selectOption(index);
        });
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedIndex) {
    if (answerSelected) return;
    
    answerSelected = true;
    const question = quizData[currentQuestionIndex];
    const buttons = document.querySelectorAll('#options-container button');
    
    buttons.forEach(function(button) {
        button.disabled = true;
    });
    
    if (selectedIndex === question.answer) {
        score++;
        buttons[selectedIndex].classList.add('correct');
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[question.answer].classList.add('correct');
    }
    
    document.getElementById('next-button').disabled = false;
}

document.getElementById('next-button').addEventListener('click', function() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('score-container').classList.remove('hidden');
    document.getElementById('score').textContent = 'You scored ' + score + ' out of ' + quizData.length;
}

document.getElementById('restart-button').addEventListener('click', function() {
    currentQuestionIndex = 0;
    score = 0;
    answerSelected = false;
    document.getElementById('score-container').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    loadQuestion();
});

loadQuestion();
