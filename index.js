const quizData = [
    {
        question: "During DNA replication, which enzyme relieves torsional strain ahead of the replication fork?",
        options: [
            "DNA Helicase",
            "DNA Ligase",
            "Topoisomerase",
            "Primase"
        ],
        correct: 2
    },
    {
        question: "In the Lac Operon system, what occurs when both glucose and lactose are present?",
        options: [
            "Transcription is completely inhibited",
            "The repressor binds to the operator",
            "Transcription occurs at high levels",
            "Transcription occurs at a basal (low) level"
        ],
        correct: 3
    },
    {
        question: "Which term describes the percentage of individuals with a genotype who exhibit the phenotype?",
        options: [
            "Expressivity",
            "Penetrance",
            "Pleiotropy",
            "Epistasis"
        ],
        correct: 1
    },
    {
        question: "The 'Wobble Hypothesis' explains why:",
        options: [
            "Ribosomes can move backward along mRNA",
            "One tRNA can recognize multiple codons",
            "DNA mutations occur at the third base",
            "Amino acids bind to any tRNA"
        ],
        correct: 1
    },
    {
        question: "In oxidative phosphorylation, what is the immediate energy source for ATP synthase?",
        options: [
            "Hydrolysis of GTP",
            "Oxidation of NADH",
            "A proton (H+) gradient",
            "Reduction of Oxygen to Water"
        ],
        correct: 2
    },
    {
        question: "Which filament forms the cleavage furrow during cytokinesis?",
        options: [
            "Intermediate filaments",
            "Microfilaments (Actin)",
            "Microtubules",
            "Kinetochores"
        ],
        correct: 1
    },
    {
        question: "Which enzyme fixes CO₂ in the Calvin Cycle?",
        options: [
            "RuBisCO",
            "ATP Synthase",
            "PEP Carboxylase",
            "NADP+ Reductase"
        ],
        correct: 0
    },
    {
        question: "What is cholesterol's role in membranes at low temperatures?",
        options: [
            "Makes membrane more rigid",
            "Facilitates ion transport",
            "Maintains fluidity",
            "Acts as hormone receptor"
        ],
        correct: 2
    },
    {
        question: "If ψs = −0.7 MPa and ψp = 0.3 MPa, what is ψw?",
        options: [
            "−1.0 MPa",
            "1.0 MPa",
            "−0.4 MPa",
            "−0.21 MPa"
        ],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultElement = document.getElementById("result");
const progressElement = document.getElementById("progress");

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];

    progressElement.textContent = 
        `Question ${currentQuestionIndex + 1} of ${quizData.length}`;

    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = "";

    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.classList.add("option");

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer";
        input.value = index;

        label.appendChild(input);
        label.append(" " + option);

        optionsElement.appendChild(label);
    });
}

function getSelectedAnswer() {
    const answers = document.getElementsByName("answer");
    for (let answer of answers) {
        if (answer.checked) {
            return parseInt(answer.value);
        }
    }
    return null;
}

nextBtn.addEventListener("click", () => {
    const selectedAnswer = getSelectedAnswer();

    if (selectedAnswer === null) {
        alert("Please select an answer before proceeding.");
        return;
    }

    if (selectedAnswer === quizData[currentQuestionIndex].correct) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        questionElement.textContent = "Quiz Completed!";
        optionsElement.innerHTML = "";
        progressElement.textContent = "";
        nextBtn.style.display = "none";
        resultElement.textContent =
            `Your Final Score: ${score} / ${quizData.length}`;
    }
});

loadQuestion();
