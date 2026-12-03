
// Web Development I - Lab Assignment 4
// Prompt Quizzer - A Quiz Game

// Array to store questions and answers
const quizQuestions = [

    // Question 1
    {
        question: "What is the capital of India?",
        answer: "New Delhi"
    },

    // Question 2
    {
        question: "Which is the largest planet",
        answer: "Jupiter"
    },

    // Question 3
    {
        question: "What is 2 + 4?",
        answer: "6"
    },

    // Question 4
    {
        question: "Who is the Chief Ministor of Haryana?",
        answer: "Nayab Singh Saini"
    },

    // Question 5
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize the score
    let score = 0;

    // Store total number of questions
    let totalQuestions = quizQuestions.length;

    // Loop through all the questions
    for (let i = 0; i < totalQuestions; i++) {

        // Store the current question and correct answer
        let currentQuestion = quizQuestions[i].question;
        let correctAnswer = quizQuestions[i].answer;

        // Take input from the user
        let userAnswer = prompt(currentQuestion);

        // Handle the Cancel button
        if (userAnswer === null) {
            userAnswer = "";
        }

        // Convert answers to lowercase and remove extra spaces
        userAnswer = userAnswer.toLowerCase().trim();
        let normalizedAnswer = correctAnswer.toLowerCase().trim();

        // Compare the user's answer with the correct answer
        if (userAnswer === normalizedAnswer) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " + correctAnswer);
        }
    }

    // Display the final score
    alert("Quiz Over! Your final score is " + score +
        " out of " + totalQuestions);
}

// Call the function to start the quiz
runQuiz();
