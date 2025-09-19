const express = require('express');
const path = require('path');
const app = express();

// Enable JSON parsing for POST requests
app.use(express.json());

// Serve static files (like index1.html) from current directory
app.use(express.static(path.join(__dirname, "public")));

// Correct answer for the quiz
const CORRECT_ANSWER = "Paris";

// POST route to check answer
app.post('/check-answer', (req, res) => {
    const userAnswer = req.body.answer;

    // Case-insensitive check
    const isCorrect = userAnswer.toLowerCase().trim() === CORRECT_ANSWER.toLowerCase().trim();

    // Send result back as JSON
    res.json({
        correct: isCorrect,
        correctAnswer: CORRECT_ANSWER
    });

    // ❌ Small bug here: console.log syntax wrong
    // console.log(Answer: "${userAnswer}" - ${isCorrect ? 'CORRECT' : 'WRONG'});
    // ✅ Fix:
    console.log(`Answer: "${userAnswer}" - ${isCorrect ? 'CORRECT' : 'WRONG'}`);
});

// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
