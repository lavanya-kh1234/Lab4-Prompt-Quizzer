// Quiz questions array
const quizQuestions = [

    // Question 1
    { question: "What is the capital of France?", answer: "Paris" },

    // Question 2
    { question: "Which planet is known as the Red Planet?", answer: "Mars" },

    // Question 3
    { question: "What is 5 + 7?", answer: "12" },

    // Question 4
    { question: "Who is President of Russia?", answer: "Vladimir Putin" },

    // Question 5
    { question: "Which language is used for web development?", answer: "JavaScript" }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Normalize and check the answer
        if (userAnswer !== null &&
            userAnswer.toLowerCase().trim() ===
            quizQuestions[i].answer.toLowerCase().trim()) {

            // Feedback for correct answer
            alert("Correct!");

            // Increase score
            score++;

        } else {

            // Feedback for wrong answer
            alert("Wrong! The correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    // Display final score
    alert("Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
