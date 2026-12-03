
# Prompt Quizzer - A Quiz Game

## Web Development I - Lab Assignment 4

### K.R. Mangalam University
### Department of Computer Science and Engineering

---

## Introduction

Prompt Quizzer is a simple interactive quiz game
developed using HTML, CSS and JavaScript.

The project allows users to test their knowledge
by answering five questions, receiving immediate
feedback and viewing their final score.

The quiz starts automatically when the webpage opens.
Users can also attempt the quiz again by clicking
the Play Again button.

## Project Objective

The main objective of this project is to understand
basic web development and JavaScript concepts
through an interactive quiz game.

The project demonstrates the integration of HTML,
external CSS and external JavaScript.

## Project Description

The quiz contains five predefined questions and
their correct answers stored in an array of objects.

JavaScript uses prompt() to accept user input
and alert() to display feedback.

Each correct answer increases the score by one.
The final score is displayed after all five questions.

HTML provides the structure of the webpage,
CSS provides styling and JavaScript handles
the complete quiz logic.

## Quiz Questions

| No. | Question | Answer |
|---|---|---|
| 1 | What is the capital of India? | New Delhi |
| 2 | Which is the largest planet? | Jupiter |
| 3 | What is 2 + 4? | 6 |
| 4 | Who is the Chief Minister of Haryana? | Nayab Singh Saini |
| 5 | Which language is used for web development? | JavaScript |

## Quiz Features

- Simple and user-friendly interface.
- Light pink and blue colour theme.
- External CSS and JavaScript.
- Sticky navigation bar.
- Automatic quiz execution.
- Five predefined quiz questions.
- Immediate feedback after each answer.
- Case-insensitive answer checking.
- Automatic removal of extra spaces.
- Handling of cancelled inputs.
- Automatic score calculation.
- Final score display.
- Interactive Play Again button.
- Button hover and active effects.
- Multiple attempts without refreshing the webpage.

## Quiz Modes

### Automatic Mode

The quiz starts automatically when the webpage
is opened in a web browser.

The runQuiz() function is called automatically
at the end of the JavaScript file.

### Replay Mode

After completing the first attempt, the user
can click the Play Again button.

The button calls the runQuiz() function again
and resets the score to zero for a new attempt.

There is no need to refresh the webpage.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Visual Studio Code
- GitHub
- Web Browser

## HTML Concepts Used

- Basic HTML document structure
- Semantic HTML elements
- Header and Footer
- Navigation Bar
- Sections
- Headings and Paragraphs
- Ordered Lists
- Unordered Lists
- Tables
- Anchor Links
- Button Element
- onclick Event
- External CSS Linking
- External JavaScript Linking

## CSS Concepts Used

- CSS Selectors
- Background Colors
- Text Colors
- Font Styling
- Margin and Padding
- Borders
- Border Radius
- Box Model
- Sticky Position
- Z-index
- Hover Effect
- Active Effect
- Button Styling
- Table Styling

## JavaScript Concepts Used

- Arrays
- Objects
- Variables
- Constants
- Functions
- For Loop
- If-Else Statements
- Comparison Operators
- Increment Operator
- prompt() Method
- alert() Method
- toLowerCase() Method
- trim() Method
- Null Value Handling
- Automatic Function Execution
- Score Calculation

## Project Structure

    Lab4-Prompt-Quizzer/
    |
    |-- index.html
    |-- style.css
    |-- quiz.js
    |-- README.md

## File Description

| File Name | Description |
|---|---|
| index.html | Contains webpage structure, information and Play Again button |
| style.css | Contains external CSS for webpage styling |
| quiz.js | Contains quiz questions, functions and scoring logic |
| README.md | Contains complete project documentation |

## Webpage Sections

The webpage contains the following sections:

1. Header
2. Navigation Bar
3. About Prompt Quizzer
4. Project Objective
5. Quiz Instructions
6. Quiz Features
7. Scoring System
8. Technologies Used
9. Play Again Section
10. Footer

## How to Run the Project

1. Download or clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all four files are in the same folder.
4. Open index.html in a web browser.
5. The quiz will start automatically.
6. Read each question carefully.
7. Enter answers in the prompt boxes.
8. View feedback after every answer.
9. Check the final score.
10. Close the final score alert.
11. Scroll down to the Play Again section.
12. Click Play Again to restart the quiz.

The project can also be opened using the
Live Server extension in Visual Studio Code.

## Running JavaScript Separately

The quiz.js file can also be executed separately
using browser Developer Tools.

1. Open a web browser.
2. Open Developer Tools.
3. Navigate to Sources and Snippets.
4. Create a new snippet.
5. Paste the JavaScript code.
6. Run the snippet.

The quiz starts automatically because the
runQuiz() function is called at the end
of the JavaScript file.

The quiz logic does not require DOM manipulation.

## Working of the Quiz

1. The user opens the webpage.
2. The external JavaScript file is loaded.
3. The runQuiz() function executes automatically.
4. The score is initialized to zero.
5. A for loop displays all five questions.
6. The prompt() method accepts user input.
7. User input is converted to lowercase.
8. Extra spaces are removed using trim().
9. Answers are checked using if-else statements.
10. Correct answers increase the score.
11. Feedback is displayed using alert().
12. The final score is displayed.
13. The user can click Play Again.
14. The runQuiz() function executes again.

## Scoring System

| Answer Type | Marks |
|---|---|
| Correct Answer | +1 |
| Incorrect Answer | 0 |
| Skipped Answer | 0 |
| Maximum Score | 5 |

There is no negative marking.

The score is reset to zero at the beginning
of every new quiz attempt.

## Expected Output

### Correct Answer

Correct!

### Incorrect Answer

Wrong! The correct answer is: Jupiter

### Example Final Score

Quiz Over! Your final score is 4 out of 5

## Input Handling

The program uses toLowerCase() to make answer
checking case-insensitive.

The trim() method removes unnecessary spaces
from the beginning and end of user input.

If the user clicks Cancel, the input is converted
into an empty string to prevent runtime errors.

Cancelled and incorrect answers receive zero marks.

## Test Cases

| Test Case | User Input | Expected Result |
|---|---|---|
| Correct answer | Jupiter | Correct |
| Incorrect answer | Earth | Wrong |
| Uppercase answer | JUPITER | Correct |
| Lowercase answer | jupiter | Correct |
| Answer with extra spaces |  Jupiter  | Correct |
| Empty input | Blank | Wrong |
| Cancel button | null | Wrong without runtime error |
| Play Again button | Click | Quiz restarts with score zero |

## Advantages

- Easy to understand and use.
- Beginner-friendly source code.
- No additional libraries required.
- No database required.
- Immediate feedback.
- Supports multiple quiz attempts.
- Demonstrates basic programming concepts.
- Can run locally in a web browser.

## Future Improvements

- Add more quiz questions.
- Introduce different difficulty levels.
- Add multiple-choice questions.
- Introduce a quiz timer.
- Add different question categories.
- Display previous quiz scores.

## Learning Outcomes

- Understanding basic HTML webpage structure.
- Applying external CSS for webpage styling.
- Linking external JavaScript with HTML.
- Creating an interactive button.
- Understanding arrays, objects and functions.
- Implementing loops and conditional statements.
- Handling user input and cancelled inputs.
- Calculating and displaying quiz scores.
- Understanding automatic function execution.
- Implementing multiple quiz attempts.
- Organizing project files using GitHub.

## Conclusion

Prompt Quizzer demonstrates the integration of
HTML, CSS and JavaScript to create a simple
interactive quiz game.

The project helps in understanding basic web
development, JavaScript programming, user input
handling and score calculation.

The automatic execution feature allows the quiz
to start immediately, while the Play Again button
allows users to attempt the quiz multiple times.

This project provides practical experience in
developing and organizing a beginner-level
web development project.

---

### Developed for Web Development I - Lab Assignment 4

### K.R. Mangalam University
