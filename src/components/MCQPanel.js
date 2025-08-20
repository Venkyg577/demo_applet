// ====================================
// MCQ PANEL COMPONENT
// ====================================

/**
 * MCQ Panel Component - 1 Column × 5 Rows Grid
 * Handles multiple choice questions with interactive feedback
 */
class MCQPanel {
    constructor(container) {
        this.container = container;
        this.currentQuestion = null;
        this.selectedAnswer = null;
        this.isAnswered = false;

        this.init();
    }

    /**
     * Initialize the MCQ panel
     */
    init() {
        // Start hidden for Step 1
        this.container.style.display = 'none';
        this.render();
    }

    /**
     * Create the MCQ grid structure
     * @returns {HTMLElement} The MCQ grid element
     */
    createMCQGrid() {
        const grid = document.createElement('div');
        grid.className = 'mcq-grid';
        grid.style.cssText = `
            display: grid;
            grid-template-columns: 1fr;
            grid-template-rows: repeat(5, 1fr);
            gap: 11px;
            width: 100%;
            height: 100%;
            padding: 20px;
            box-sizing: border-box;
        `;

        // Create grid rows
        this.createQuestionRow(grid);
        this.createOptionRows(grid);
        this.createFeedbackRow(grid);

        return grid;
    }

    /**
     * Create question row
     * @param {HTMLElement} grid - The grid container
     */
    createQuestionRow(grid) {
        const row = document.createElement('div');
        row.className = 'mcq-row question-row';
        row.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            background: transparent;
            border: none;
            padding: 20px;
            text-align: center;
            color: white;
            font-size: 30px;
            font-weight: 500;
            line-height: 1.4;
        `;
        row.textContent = 'Question will appear here';
        row.dataset.row = 'question';

        grid.appendChild(row);
    }

    /**
     * Create option rows
     * @param {HTMLElement} grid - The grid container
     */
    createOptionRows(grid) {
        for (let i = 1; i <= 3; i++) {
            const row = document.createElement('div');
            row.className = `mcq-row option-row option-${i}`;
            row.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 12px;
                padding: 20px;
                text-align: center;
                color: white;
                font-size: 30px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
                position: relative;
            `;
            row.textContent = `Option ${i}`;
            row.dataset.row = `option-${i}`;
            row.dataset.optionIndex = i - 1;

            // Add click handler
            row.addEventListener('click', () => this.handleOptionClick(row, i - 1));

            grid.appendChild(row);
        }
    }

    /**
     * Handle option click
     * @param {HTMLElement} optionRow - The clicked option row
     * @param {number} optionIndex - The index of the clicked option
     */
    handleOptionClick(optionRow, optionIndex) {
        // If already answered correctly, don't allow more clicks
        if (this.isAnswered) {
            return;
        }

        // Remove previous selection styling
        this.container.querySelectorAll('.option-row').forEach(row => {
            row.style.background = 'rgba(255, 255, 255, 0.1)';
            row.style.border = '2px solid rgba(255, 255, 255, 0.3)';
            row.style.boxShadow = 'none';
        });

        this.selectedAnswer = optionIndex;

        // Check if answer is correct
        const isCorrect = optionIndex === this.currentQuestion?.correctAnswer;
        
        if (isCorrect) {
            // Play correct answer sound
            if (window.globalAudioManager) {
                window.globalAudioManager.playCorrect();
            }
            
            // Correct answer - turn green and mark as answered
            optionRow.style.background = 'rgba(39, 174, 96, 0.8)';
            optionRow.style.border = '3px solid #27ae60';
            optionRow.style.boxShadow = '0 0 10px rgba(39, 174, 96, 0.5)';
            this.isAnswered = true;
            
            // Disable all option clicks after correct answer
            this.container.querySelectorAll('.option-row').forEach(row => {
                row.style.cursor = 'default';
                row.style.opacity = '0.7';
            });
            
        } else {
            // Play wrong answer sound
            if (window.globalAudioManager) {
                window.globalAudioManager.playWrong();
            }
            
            // Wrong answer - turn red but allow retry
            optionRow.style.background = 'rgba(231, 76, 60, 0.8)';
            optionRow.style.border = '3px solid #e74c3c';
            optionRow.style.boxShadow = '0 0 10px rgba(231, 76, 60, 0.5)';
            this.isAnswered = false; // Allow retry
        }

        // Show appropriate feedback based on option selected
        const feedbackRow = this.container.querySelector('.feedback-row');
        if (feedbackRow) {
            if (isCorrect) {
                // Use different success messages based on the question
                let successText = window.getTranslatedText ? window.getTranslatedText('borrowFromNextPlace') : 'Yes, we borrow from the next place.';
                if (this.currentQuestion && this.currentQuestion.question.includes('Which place do we borrow from now')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('borrowFromNextPlaceLeft') : 'Yes, we borrow from the next place to the left.';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('tens place becomes')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('hundredsToTens') : 'Yes, 1 Hundreds = 10 Tens.';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('units place becomes')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('tensToUnits') : 'Yes, 1 Tens = 10 Units. 3 Units + 10 Units = 13 Units';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('13 - 9')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('exactlyCorrect') : 'Exactly! You are correct!';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('9 - 8')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('exactlyCorrect') : 'Exactly! You are correct!';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('4 - 2')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('exactlyCorrect') : 'Exactly! You are correct!';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('13 - 9 =')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('exactlyCorrect') : 'Exactly! You are correct!';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('9 - 8 =')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('exactlyCorrect') : 'Exactly! You are correct!';
                } else if (this.currentQuestion && this.currentQuestion.question.includes('4 - 2 =')) {
                    successText = window.getTranslatedText ? window.getTranslatedText('exactlyCorrect') : 'Exactly! You are correct!';
                }
                
                feedbackRow.textContent = successText;
                feedbackRow.style.background = 'transparent';
                feedbackRow.style.border = 'none';
                feedbackRow.style.color = 'white';
            } else {
                // Specific feedback based on option selected and question type
                let feedbackText = window.getTranslatedText ? window.getTranslatedText('notRightTryAgain') : 'No, that\'s not right! Try again.';
                
                if (this.currentQuestion && this.currentQuestion.question.includes('take 9 away from 3')) {
                    // First MCQ (cant-take-9-from-3)
                    if (optionIndex === 0) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('wrongZero3minus9') : 'No, that\'s not right, 3 - 9 is not 0! Try again.';
                    } else if (optionIndex === 2) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('wrongSwapDigits') : 'No, if we swap, the original numbers will change. Try again.';
                    }
                } else if (this.currentQuestion && this.currentQuestion.question.includes('Which place do we borrow from now')) {
                    // Second MCQ (tens-is-zero-mcq)
                    if (optionIndex === 1) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('cantBorrowFromZero') : 'No, tens digit is 0, we can\'t borrow! Try again.';
                    } else if (optionIndex === 2) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('borrowForUnitsNotFromUnits') : 'No, we have to borrow for units place, not from units place. Try again.';
                    }
                } else if (this.currentQuestion && this.currentQuestion.question.includes('tens place becomes')) {
                    // Third MCQ (tens-becomes-mcq)
                    if (optionIndex === 0 || optionIndex === 2) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('incorrectTryAgain') : 'No, that\'s incorrect. Try again.';
                    }
                } else if (this.currentQuestion && this.currentQuestion.question.includes('units place becomes')) {
                    // Fourth MCQ (units-becomes-mcq)
                    if (optionIndex === 0 || optionIndex === 1) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('incorrectTryAgain') : 'No, that\'s incorrect. Try again.';
                    }
                } else if (this.currentQuestion && this.currentQuestion.question.includes('13 - 9') || this.currentQuestion.question.includes('13 - 9 =')) {
                    // Fifth MCQ (compute-units) - all wrong answers get same message
                    if (optionIndex === 0 || optionIndex === 1) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('incorrectTryAgain') : 'No, that\'s incorrect. Try again.';
                    }
                } else if (this.currentQuestion && this.currentQuestion.question.includes('9 - 8') || this.currentQuestion.question.includes('9 - 8 =')) {
                    // Sixth MCQ (compute-tens) - all wrong answers get same message
                    if (optionIndex === 1 || optionIndex === 2) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('incorrectTryAgain') : 'No, that\'s incorrect. Try again.';
                    }
                } else if (this.currentQuestion && this.currentQuestion.question.includes('4 - 2') || this.currentQuestion.question.includes('4 - 2 =')) {
                    // Seventh MCQ (compute-hundreds) - all wrong answers get same message
                    if (optionIndex === 0 || optionIndex === 2) {
                        feedbackText = window.getTranslatedText ? window.getTranslatedText('incorrectTryAgain') : 'No, that\'s incorrect. Try again.';
                    }
                }
                
                feedbackRow.textContent = feedbackText;
                feedbackRow.style.background = 'transparent';
                feedbackRow.style.border = 'none';
                feedbackRow.style.color = 'white';
            }
        }

        // Emit custom event for parent component
        const event = new CustomEvent('mcqAnswer', {
            detail: {
                selectedAnswer: optionIndex,
                correctAnswer: this.currentQuestion?.correctAnswer,
                isCorrect: isCorrect
            }
        });
        this.container.dispatchEvent(event);
    }

    /**
     * Create feedback row
     * @param {HTMLElement} grid - The grid container
     */
    createFeedbackRow(grid) {
        const row = document.createElement('div');
        row.className = 'mcq-row feedback-row';
        row.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            background: transparent;
            border: none;
            padding: 20px;
            text-align: center;
            color: white;
            font-size: 30px;
            font-weight: 500;
            min-height: 60px;
        `;
        row.textContent = '';
        row.dataset.row = 'feedback';

        grid.appendChild(row);
    }

    /**
     * Set question data
     * @param {Object} questionData - Question data object
     */
    setQuestion(questionData) {
        this.currentQuestion = questionData;
        this.selectedAnswer = null;
        this.isAnswered = false;

        // Show the MCQ panel
        this.container.style.display = 'block';

        // Update question text
        const questionRow = this.container.querySelector('.question-row');
        if (questionRow) {
            const questionText = questionData.question || 'Question';
            
            // Special styling for math questions (13 - 9 =, 9 - 8 =, and 4 - 2 =)
            if (questionText.includes('13 - 9')) {
                questionRow.innerHTML = `<span style="color: #87CEEB; font-size: 60px; font-weight: bold;">13 - 9 =</span>`;
            } else if (questionText.includes('9 - 8')) {
                questionRow.innerHTML = `<span style="color: #FF69B4; font-size: 60px; font-weight: bold;">9 - 8 =</span>`;
            } else if (questionText.includes('4 - 2')) {
                questionRow.innerHTML = `<span style="color: #FFD700; font-size: 60px; font-weight: bold;">4 - 2 =</span>`;
            } else {
                questionRow.textContent = questionText;
            }
        }

        // Update options and reset styling
        questionData.options?.forEach((option, index) => {
            const optionRow = this.container.querySelector(`.option-${index + 1}`);
            if (optionRow) {
                optionRow.textContent = option;
                optionRow.style.background = 'rgba(255, 255, 255, 0.1)';
                optionRow.style.border = '2px solid rgba(255, 255, 255, 0.3)';
                optionRow.style.boxShadow = 'none';
                optionRow.style.cursor = 'pointer';
                optionRow.style.opacity = '1';
            }
        });

        // Clear feedback
        const feedbackRow = this.container.querySelector('.feedback-row');
        if (feedbackRow) {
            feedbackRow.textContent = window.getTranslatedText ? window.getTranslatedText('selectAnAnswer') : 'Select an answer';
            feedbackRow.style.background = 'transparent';
            feedbackRow.style.border = 'none';
        }
    }

    /**
     * Show feedback
     * @param {string} feedback - Feedback text to display
     * @param {boolean} isCorrect - Whether the answer was correct
     */
    showFeedback(feedback, isCorrect) {
        const feedbackRow = this.container.querySelector('.feedback-row');
        if (feedbackRow) {
            feedbackRow.textContent = feedback;
            feedbackRow.style.background = isCorrect ?
                'rgba(39, 174, 96, 0.3)' : 'rgba(231, 76, 60, 0.3)';
            feedbackRow.style.border = isCorrect ?
                '2px solid #27ae60' : '2px solid #e74c3c';
        }

        // Update option styling based on correctness
        if (this.selectedAnswer !== null) {
            const correctOption = this.container.querySelector(`.option-${this.currentQuestion.correctAnswer + 1}`);
            if (correctOption) {
                correctOption.style.background = 'rgba(39, 174, 96, 0.3)';
                correctOption.style.border = '2px solid #27ae60';
            }

            if (!isCorrect && this.selectedAnswer !== this.currentQuestion.correctAnswer) {
                const selectedOption = this.container.querySelector(`.option-${this.selectedAnswer + 1}`);
                if (selectedOption) {
                    selectedOption.style.background = 'rgba(231, 76, 60, 0.3)';
                    selectedOption.style.border = '2px solid #e74c3c';
                }
            }
        }
    }

    /**
     * Reset MCQ panel
     */
    reset() {
        this.currentQuestion = null;
        this.selectedAnswer = null;
        this.isAnswered = false;

        // Reset styling
        this.container.querySelectorAll('.option-row').forEach(row => {
            row.style.background = 'rgba(255, 255, 255, 0.1)';
            row.style.border = '2px solid rgba(255, 255, 255, 0.3)';
        });

        const feedbackRow = this.container.querySelector('.feedback-row');
        if (feedbackRow) {
            feedbackRow.textContent = '';
            feedbackRow.style.background = 'rgba(255, 255, 255, 0.1)';
            feedbackRow.style.border = '2px solid rgba(255, 255, 255, 0.3)';
        }
    }

    /**
     * Update the component
     * @param {Object} stepData - Step data object
     */
    update(stepData) {
        if (stepData.type === 'mcq') {
            this.container.style.display = 'block';
            this.setQuestion(stepData.question);
        } else if (stepData.id === 'final') {
            this.container.style.display = 'block';
            this.showSummaryGrid();
        } else {
            this.container.style.display = 'none';
            this.reset();
        }
    }

    /**
     * Show clean summary grid for final step
     */
    showSummaryGrid() {
        this.container.style.display = 'block';
        this.container.innerHTML = '';
        
        const summaryGrid = document.createElement('div');
        summaryGrid.className = 'summary-grid';
        summaryGrid.style.cssText = `
            display: grid;
            grid-template-columns: 60px repeat(3, 1fr);
            grid-template-rows: 1fr 1fr 1fr 1fr 0.3fr 1fr;
            gap: 11px;
            width: 100%;
            height: 100%;
            padding: 20px;
            box-sizing: border-box;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            opacity: 0;
            animation: summaryFadeIn 0.8s ease-out forwards;
        `;
        
        // Add CSS animation for smooth appearance
        const style = document.createElement('style');
        style.textContent = `
            @keyframes summaryFadeIn {
                from {
                    opacity: 0;
                    transform: scale(0.95);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(style);

        // Row 1: Empty row (no HTU labels in summary)
        this.createSummaryCell(summaryGrid, 0, 0, '', 'transparent');
        this.createSummaryCell(summaryGrid, 0, 1, '', 'transparent');
        this.createSummaryCell(summaryGrid, 0, 2, '', 'transparent');
        this.createSummaryCell(summaryGrid, 0, 3, '', 'transparent');

        // Row 2: Empty row (no working splits in summary)
        this.createSummaryCell(summaryGrid, 1, 0, '', 'transparent');
        this.createSummaryCell(summaryGrid, 1, 1, '', 'transparent');
        this.createSummaryCell(summaryGrid, 1, 2, '', 'transparent');
        this.createSummaryCell(summaryGrid, 1, 3, '', 'transparent');

        // Row 3: Top number (503) - clean white font
        this.createSummaryCell(summaryGrid, 2, 0, '', 'transparent');
        this.createSummaryCell(summaryGrid, 2, 1, '5', 'white');
        this.createSummaryCell(summaryGrid, 2, 2, '0', 'white');
        this.createSummaryCell(summaryGrid, 2, 3, '3', 'white');

        // Row 4: Bottom number (289) with minus sign - clean white font
        this.createSummaryCell(summaryGrid, 3, 0, '-', 'white');
        this.createSummaryCell(summaryGrid, 3, 1, '2', 'white');
        this.createSummaryCell(summaryGrid, 3, 2, '8', 'white');
        this.createSummaryCell(summaryGrid, 3, 3, '9', 'white');

        // Row 5: Minus line
        this.createSummaryMinusLine(summaryGrid, 4);

        // Row 6: Answer (214) - clean white font
        this.createSummaryCell(summaryGrid, 5, 0, '', 'transparent');
        this.createSummaryCell(summaryGrid, 5, 1, '2', 'white');
        this.createSummaryCell(summaryGrid, 5, 2, '1', 'white');
        this.createSummaryCell(summaryGrid, 5, 3, '4', 'white');

        this.container.appendChild(summaryGrid);
    }

    /**
     * Create a cell for the summary grid
     * @param {HTMLElement} grid - The summary grid
     * @param {number} row - Row index
     * @param {number} col - Column index
     * @param {string} text - Text to display
     * @param {string} color - Text color
     */
    createSummaryCell(grid, row, col, text, color) {
        const cell = document.createElement('div');
        cell.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 64px;
            font-weight: 700;
            color: ${color};
            background: transparent;
            border: none;
            grid-row: ${row + 1};
            grid-column: ${col + 1};
            font-family: 'Arial', sans-serif;
            text-align: center;
            line-height: 1;
        `;
        cell.textContent = text;
        grid.appendChild(cell);
    }

    /**
     * Create minus line for summary grid
     * @param {HTMLElement} grid - The summary grid
     * @param {number} row - Row index
     */
    createSummaryMinusLine(grid, row) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell minus-line';
        cell.style.cssText = `
            grid-row: ${row + 1};
            grid-column: 1 / -1;
            height: 4px;
            background: white;
            border-radius: 2px;
            margin: 10px 0;
        `;
        cell.dataset.row = row;
        cell.dataset.type = 'minus-line';
        grid.appendChild(cell);
    }

    /**
     * Render the component
     */
    render() {
        this.container.innerHTML = '';
        const grid = this.createMCQGrid();
        this.container.appendChild(grid);
    }

    /**
     * Get current question data
     * @returns {Object|null} Current question data
     */
    getCurrentQuestion() {
        return this.currentQuestion;
    }

    /**
     * Get selected answer
     * @returns {number|null} Selected answer index
     */
    getSelectedAnswer() {
        return this.selectedAnswer;
    }

    /**
     * Check if question is answered
     * @returns {boolean} Whether the question is answered
     */
    isQuestionAnswered() {
        return this.isAnswered;
    }

    /**
     * Destroy component and clean up
     */
    destroy() {
        // Remove event listeners
        this.container.querySelectorAll('.option-row').forEach(row => {
            row.removeEventListener('click', this.handleOptionClick);
        });
        
        // Clear container
        if (this.container) {
            this.container.innerHTML = '';
        }
        
        // Reset state
        this.currentQuestion = null;
        this.selectedAnswer = null;
        this.isAnswered = false;
    }
}

// Export to global scope for non-ES6 loading
window.MCQPanelClass = MCQPanel;
