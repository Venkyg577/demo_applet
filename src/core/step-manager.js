// ====================================
// STEP MANAGER - Clean Step-by-Step Implementation
// Handles all step progression and text updates
// ====================================

class StepManager {
    constructor() {
        this.currentStepIndex = 0;
        this.currentStep = null;
        this.canProceed = false;
        this.userProgress = {};
        this.lessonScript = null;
        this.isInitialized = false;
        this.navigation = null;
    }
    
    // Initialize with lesson script
    initialize(script, updateUI = true) {
        this.lessonScript = script;
        this.loadStep(0, updateUI); // Start with step 0
        this.isInitialized = true;
    }

    // Initialize navigation component
    initializeNavigation(onNextClick) {
        if (typeof Navigation !== 'undefined') {
            this.navigation = new Navigation();
            this.onNextClick = onNextClick; // Store the callback
            
        } else {
        }
    }

    // Add navigation to DOM when ready
    addNavigationToDOM() {
        
        if (this.navigation && !this.navigation.isAddedToDOM) {
            const navElement = this.navigation.create(this.onNextClick);
            
            // Add to the bottom row of the right panel
            const bottomRow = document.querySelector('.bottom-row');
            
            if (bottomRow) {
                bottomRow.appendChild(navElement);
                
                // Set initial state
                this.navigation.setActive(this.canProceed);
                this.navigation.isAddedToDOM = true;
                
            } else {
                // Fallback to main container
                const mainContainer = document.querySelector('.main-container') || document.body;
                if (mainContainer) {
                    mainContainer.appendChild(navElement);
                    this.navigation.setActive(this.canProceed);
                    this.navigation.isAddedToDOM = true;
                }
            }
        } else {
        }
    }
    
    // Load step data and update all elements
    loadStep(stepIndex, updateUI = true) {
        if (!this.lessonScript || !this.lessonScript.steps) {
            return false;
        }
        
        if (stepIndex < 0 || stepIndex >= this.lessonScript.steps.length) {
            return false;
        }
        
        this.currentStepIndex = stepIndex;
        this.currentStep = this.lessonScript.steps[stepIndex];
        
        
        // Reset user progress for new step
        this.canProceed = false;
        
        // Clear any previous step progress
        if (this.currentStep && this.currentStep.id) {
            delete this.userProgress[this.currentStep.id];
        }
        
        // Handle action-type steps
        if (this.currentStep.type === 'action') {
            if (this.currentStep.action === 'RESTART') {
                this.handleRestartAction();
                return true; // Don't continue with normal step processing
            }
        }
        
        // Set character based on step type
        if (this.currentStep.type === 'mcq') {
            this.changeCharacter('curious');
        } else {
            this.changeCharacter('neutral');
        }
        
        // Update all UI elements for this step only if requested
        if (updateUI) {
            this.updateAllElements();
        }
        
        return true;
    }
    
    // Update ALL text elements at once
    updateAllElements() {
        if (!this.currentStep) {
            return;
        }
        
        
        // 1. Update Character Dialogue
        this.updateDialogue();
        
        // 2. Update Top Row Message
        this.updateTopMessage();
        
        // 3. Update MCQ Panel
        this.updateMCQPanel();
        
        // 4. Update Place Value Board
        this.updatePlaceValueBoard();
        
        // 5. Update Next Button State
        this.updateNextButton();
        
        // Note: Removed auto-completion for tap-borrow-tens-to-units - it should be a proper tap step
        
    }
    
    // 1. Character Dialogue Update
    updateDialogue() {
        const dialogueBox = document.querySelector('.dialogue-container');
        if (dialogueBox) {
            // For MCQ step after minus button, keep the previous step's dialogue
            let text;
            if (this.currentStep.id === 'cant-take-9-from-3') {
                text = this.getTranslatedText('tapMinusUnits'); // Keep previous step's message
                            } else if (this.currentStep.id === 'tens-is-zero-mcq') {
                    text = this.getTranslatedText('tensIsZero'); // Special message for tens zero MCQ
                } else if (this.currentStep.id === 'tens-becomes-mcq') {
                text = this.getTranslatedText('splitHundreds'); // Same as split hundreds message
            } else if (this.currentStep.id === 'tap-borrow-tens-to-units') {
                text = this.getTranslatedText('borrowFromTensPlace'); // Now we have enough to borrow from tens
            } else if (this.currentStep.id === 'info-split-tens') {
                text = this.getTranslatedText('splitTens'); // Split 10 as 9 + 1
            } else if (this.currentStep.id === 'units-becomes-mcq') {
                text = this.getTranslatedText('splitTens'); // Same split message for MCQ
            } else if (this.currentStep.id === 'compute-units') {
                text = this.getTranslatedText('tapMinusUnitsNowSubtract'); // Subtraction message
            } else if (this.currentStep.id === 'tap-minus-tens') {
                text = this.getTranslatedText('tapMinusTens'); // Tens subtraction tap message
            } else if (this.currentStep.id === 'compute-tens') {
                text = this.getTranslatedText('tapMinusTens'); // Tens subtraction message
            } else if (this.currentStep.id === 'tap-minus-hundreds') {
                text = this.getTranslatedText('tapMinusHundreds'); // Hundreds subtraction tap message
            } else if (this.currentStep.id === 'compute-hundreds') {
                text = this.getTranslatedText('tapMinusHundreds'); // Hundreds subtraction message
            } else {
                text = this.getTranslatedText(this.currentStep.instructionKey);
            }
            
            // Find the inner text div (the one with our 40px font styling)
            const textDiv = dialogueBox.querySelector('div');
            if (textDiv) {
                // Format text with HTML for bold formatting
                let formattedText = text;
                
                // Make "right to left" bold if it appears in the text
                if (text.includes('right to left')) {
                    formattedText = text.replace('right to left', '<strong>right to left</strong>');
                }
                
                // Update with HTML formatting, preserving all styling
                textDiv.innerHTML = formattedText;
            } else {
                // Fallback: if inner div not found, update container but log warning
                dialogueBox.innerHTML = text;
            }
        } else {
        }
    }
    
            // 2. Top Row Message Update
        updateTopMessage() {
            const topMessage = document.querySelector('.top-row div');
            if (topMessage) {
                let message = '';
                
                            // Check for final step first (before general info step fallback)
            if (this.currentStep.id === 'final' || (this.currentStep.type === 'info' && this.currentStep.instructionKey === 'finalCongrats')) {
                message = this.getTranslatedText('tryNew');
            } else if (this.currentStep.type === 'info') {
                message = this.getTranslatedText('clickNextToContinue');
            } else if (this.currentStep.type === 'mcq') {
                // Show different message based on whether correct answer was selected
                if (this.canProceed) {
                    message = this.getTranslatedText('clickOnNextToProceed');
                } else {
                    message = ''; // No message until correct answer
                }
            } else if (this.currentStep.type === 'tap') {
                // Don't show "Tap on the highlighted element" for the minus button step
                if (this.currentStep.id === 'tap-minus-units-1') {
                    message = ''; // No top message for this step
                } else if (this.currentStep.id === 'tap-borrow-tens') {
                    message = this.getTranslatedText('tapDigitAtTensPlaceToBorrow');
                } else if (this.currentStep.id === 'tap-borrow-hundreds') {
                    message = this.getTranslatedText('tapDigitAtHundredsPlaceToBorrow');
                } else if (this.currentStep.id === 'tap-borrow-tens-to-units') {
                    message = this.getTranslatedText('tapDigitAtTensPlaceToBorrow'); // Proper tap instruction
                } else if (this.currentStep.id === 'tap-minus-units-2') {
                    message = this.getTranslatedText('tapMinusSignToSubtract');
                } else if (this.currentStep.id === 'tap-minus-tens') {
                    message = this.getTranslatedText('tapMinusSignToSubtract');
                } else if (this.currentStep.id === 'tap-minus-hundreds') {
                    message = this.getTranslatedText('tapMinusSignToSubtract');
                } else {
                message = this.getTranslatedText('tapOnHighlightedElement');
                }
            } else {
                message = this.getTranslatedText('followInstructions');
            }
                
                topMessage.textContent = message;
            } else {
            }
        }
    
    // 3. MCQ Panel Update
    updateMCQPanel() {
        
        if (window.mcqPanel) {
            if (this.currentStep.type === 'mcq') {
                const questionData = {
                    question: this.getTranslatedText(this.currentStep.instructionKey),
                    options: this.currentStep.mcq.optionKeys.map(key => this.getTranslatedText(key)),
                    correctAnswer: this.currentStep.mcq.correctIndex
                };
                
                window.mcqPanel.setQuestion(questionData);
            } else {
                // Use the MCQPanel's update method which handles final step logic
                window.mcqPanel.update(this.currentStep);
                
                if (this.currentStep.id === 'final') {
                } else {
                }
            }
        } else {
        }
    }
    
    // 4. Place Value Board Update
    updatePlaceValueBoard() {
        if (window.placeValueBoard) {
            window.placeValueBoard.update(this.currentStep);
        } else {
        }
    }
    
    // 5. Next Button State Update
    updateNextButton() {
        // Don't override canProceed if it's already set by user action
        // Only set initial state for new steps
        if (this.currentStep.type === 'info' && !this.userProgress[this.currentStep.id]) {
            this.canProceed = true; // Info steps can proceed immediately
        } else if (this.currentStep.type === 'mcq' && !this.userProgress[this.currentStep.id]) {
            // MCQ steps start with canProceed = false until correct answer
            this.canProceed = false;
        } else if (this.currentStep.type === 'tap' && !this.userProgress[this.currentStep.id]) {
            // Tap steps start with canProceed = false until correct tap
            this.canProceed = false;
        }
        
        
        // Update navigation component if available
        if (this.navigation) {
            this.navigation.setActive(this.canProceed);
            
            // Update button text for final step
            if (this.currentStep.id === 'final') {
                this.navigation.setButtonText(this.getTranslatedText('tryNewButton'));
            } else {
                this.navigation.setButtonText(this.getTranslatedText('nextButton'));
            }
        }
        
        // Fallback: Update button appearance directly if navigation not available
        const nextButton = document.querySelector('.cta-button');
        if (nextButton) {
            nextButton.disabled = !this.canProceed;
            nextButton.style.background = this.canProceed ? '#FFA500' : '#666666';
            nextButton.style.border = this.canProceed ? '3px solid #FFD700' : '3px solid #444444';
            nextButton.style.cursor = this.canProceed ? 'pointer' : 'not-allowed';
            
            // Update button text for final step
            if (this.currentStep.id === 'final') {
                nextButton.textContent = this.getTranslatedText('tryNewButton');
            } else {
                nextButton.textContent = this.getTranslatedText('nextButton');
            }
            
            // Adjust fallback button width to fit the new text
            this.adjustFallbackButtonWidth(nextButton);
            
            // Add/remove glow animation based on canProceed state
            if (this.canProceed) {
                nextButton.style.animation = 'blinkBorder 2s ease-in-out infinite';
                nextButton.style.boxShadow = '0 0 8px #FFD700';
            } else {
                nextButton.style.animation = 'none';
                nextButton.style.boxShadow = 'none';
            }
        } else {
            // Navigation component is handling the button, so this is expected
        }
    }
    
    // Adjust fallback button width to fit the text content
    adjustFallbackButtonWidth(button) {
        if (button) {
            // Create a temporary span to measure text width
            const tempSpan = document.createElement('span');
            tempSpan.style.cssText = `
                position: absolute;
                visibility: hidden;
                height: 0;
                white-space: nowrap;
                font-size: 40px;
                font-weight: bold;
                font-family: inherit;
            `;
            tempSpan.textContent = button.textContent;
            document.body.appendChild(tempSpan);
            
            // Get the text width and add padding
            const textWidth = tempSpan.offsetWidth;
            const totalWidth = Math.max(200, textWidth + 40); // 200px minimum + 20px padding on each side
            
            // Update button width
            button.style.width = `${totalWidth}px`;
            
            // Clean up
            document.body.removeChild(tempSpan);
            
        }
    }
    
    // Handle user interactions
    handleUserAction(action, data) {
        if (!this.currentStep) {
            return false;
        }
        
        
        let success = false;
        
        if (this.currentStep.type === 'mcq') {
            if (data.selectedAnswer === this.currentStep.mcq.correctIndex) {
                success = true;
                this.canProceed = true;
                // Store progress for this step
                this.userProgress[this.currentStep.id] = 'correct';
                this.showFeedback(this.getTranslatedText('correct'), 'success');
                
                // Play correct sound for successful MCQ answer
                if (window.globalAudioManager) {
                    window.globalAudioManager.playCorrect();
                }
                
                // Change character to excited for correct answer
                this.changeCharacter('excited');
                
                // Enable Next button after correct answer
                this.updateNextButton();
                
                // Special handling for compute MCQs - populate answer in grid
                if (this.currentStep.id === 'compute-units') {
                    // Get the PlaceValueBoard component and populate the units answer
                    const placeValueBoard = window.placeValueBoard;
                    if (placeValueBoard && typeof placeValueBoard.populateUnitsAnswer === 'function') {
                        placeValueBoard.populateUnitsAnswer('4');
                    } else {
                    }
                } else if (this.currentStep.id === 'compute-tens') {
                    // Get the PlaceValueBoard component and populate the tens answer
                    const placeValueBoard = window.placeValueBoard;
                    if (placeValueBoard && typeof placeValueBoard.populateTensAnswer === 'function') {
                        placeValueBoard.populateTensAnswer('1');
                    } else {
                    }
                } else if (this.currentStep.id === 'compute-hundreds') {
                    // Get the PlaceValueBoard component and populate the hundreds answer
                    const placeValueBoard = window.placeValueBoard;
                    if (placeValueBoard && typeof placeValueBoard.populateHundredsAnswer === 'function') {
                        placeValueBoard.populateHundredsAnswer('2');
                    } else {
                    }
                    
                    // Mark as completed and enable Next button for final step
                    this.canProceed = true;
                    this.updateNextButton();
                    return true; // Return early to avoid updateNextButton call
                }
            } else {
                this.canProceed = false;
                // Store progress for this step
                this.userProgress[this.currentStep.id] = 'incorrect';
                this.showFeedback(this.getTranslatedText('tryAgain'), 'error');
                
                // Play wrong sound for incorrect MCQ answer
                if (window.globalAudioManager) {
                    window.globalAudioManager.playWrong();
                }
                
                // Change character to sad for wrong answer
                this.changeCharacter('sad');
            }
            
            // Update top message after character change
            this.updateTopMessage();
        } else if (this.currentStep.type === 'tap') {
            if (data.targetId === this.currentStep.tapTargetId) {
                success = true;
                // Store progress for this step immediately
                this.userProgress[this.currentStep.id] = 'correct';
                this.showFeedback(this.getTranslatedText('good'), 'success');
                
                // Only play correct sound for non-minus button taps
                // Minus buttons already play click sound in their click handlers
                if (window.globalAudioManager && !data.targetId.includes('minus')) {
                    window.globalAudioManager.playCorrect();
                }
                
                // For the minus button tap, automatically proceed to MCQ
                if (this.currentStep.id === 'tap-minus-units-1' && data.targetId === 'minus-U') {
                    // Don't set canProceed = true here to avoid button flicker
                    // Just proceed directly to next step after delay with force flag
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                }
                // For the tens digit tap, automatically proceed to MCQ
                else if (this.currentStep.id === 'tap-borrow-tens' && data.targetId === 'digit-T') {
                    // Don't set canProceed = true here to avoid button flicker
                    // Just proceed directly to next step after delay with force flag
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                }
                // For the hundreds digit tap, automatically proceed to split display
                else if (this.currentStep.id === 'tap-borrow-hundreds' && data.targetId === 'digit-H') {
                    // Don't set canProceed = true here to avoid button flicker
                    // Just proceed directly to next step after delay with force flag
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                }
                // For the tens digit "10" tap, automatically proceed to split display
                else if (this.currentStep.id === 'tap-borrow-tens-to-units' && data.targetId === 'digit-T') {
                    // Don't set canProceed = true here to avoid button flicker
                    // Just proceed directly to next step after delay with force flag
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                }
                // For the final minus button tap, automatically proceed to computation MCQ
                else if (this.currentStep.id === 'tap-minus-units-2' && data.targetId === 'minus-U') {
                    // Mark as completed and proceed
                    this.userProgress[this.currentStep.id] = 'correct';
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                }
                // For the tens minus button tap, automatically proceed to tens computation MCQ
                else if (this.currentStep.id === 'tap-minus-tens' && data.targetId === 'minus-T') {
                    // Mark as completed and proceed
                    this.userProgress[this.currentStep.id] = 'correct';
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                }
                // For the hundreds minus button tap, automatically proceed to hundreds computation MCQ
                else if (this.currentStep.id === 'tap-minus-hundreds' && data.targetId === 'minus-H') {
                    // Mark as completed and proceed
                    this.userProgress[this.currentStep.id] = 'correct';
                    setTimeout(() => {
                        this.nextStep(true); // Force transition
                    }, 500);
                    return true; // Return early to avoid updateNextButton call
                } else {
                    this.canProceed = true;
                }
            } else {
                this.canProceed = false;
                this.showFeedback('Tap the correct element', 'error');
            }
        }
        
        if (success || this.canProceed) {
            this.updateNextButton();
        } else {
            this.updateNextButton();
        }
        
        return success || this.canProceed;
    }
    
    // Show feedback message
    showFeedback(message, type) {
        
        // For now, just log feedback
        // Later we can add visual feedback display
        if (type === 'success') {
        } else {
        }
    }

    // Change character image based on state
    changeCharacter(emotion) {
        
        // Find the character image element - try multiple selectors
        let characterImage = document.getElementById('character-image');
        
        if (!characterImage) {
            // Try alternative selectors
            characterImage = document.querySelector('.character-image') || 
                           document.querySelector('[data-character]') ||
                           document.querySelector('img[src*="character"]');
        }
        
        if (characterImage) {
            let imageSrc = 'assets/character_neutral.png';
            
            switch (emotion) {
                case 'curious':
                    imageSrc = 'assets/character_curious.png';
                    break;
                case 'excited':
                    imageSrc = 'assets/character_excited1.png';
                    break;
                case 'sad':
                    imageSrc = 'assets/character_Sad.png';
                    break;
                default:
                    imageSrc = 'assets/character_neutral.png';
            }
            
            characterImage.src = imageSrc;
            
            // Verify the change
            setTimeout(() => {
            }, 100);
        } else {
            // Debug: look for any elements with "character" in the ID or class
            const allElements = document.querySelectorAll('[id*="character"], [class*="character"], img[src*="character"]');
        }
    }
    
    // Handle restart action with congratulations popup
    handleRestartAction() {
        
        // Show simple browser alert
        alert('🎉 Congratulations! You have successfully completed the subtraction lesson!');
        
        // End the applet
    }
    
    // Move to next step
    nextStep(forceTransition = false) {
        // Allow forced transition for automatic step changes (like minus button tap)
        if (!forceTransition && !this.canProceed) {
            return false;
        }
        
        const nextStepId = this.currentStep.onSuccess;
        if (nextStepId) {
            // Find next step index
            const nextIndex = this.lessonScript.steps.findIndex(s => s.id === nextStepId);
            if (nextIndex !== -1) {
                this.loadStep(nextIndex, true); // Always update UI when moving to next step
                return true;
            } else {
            }
        } else {
        }
        
        return false;
    }
    
    // Get current step info
    getCurrentStepInfo() {
        return {
            index: this.currentStepIndex,
            id: this.currentStep?.id,
            type: this.currentStep?.type,
            canProceed: this.canProceed,
            instruction: this.currentStep?.instructionKey
        };
    }
    
    // Translation helper - now uses the centralized language system
    getTranslatedText(key) {
        // Use the global language system if available
        if (typeof window.getTranslatedText === 'function') {
            return window.getTranslatedText(key);
        }
        
        // Fallback to key if language system not available
        return key;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { StepManager };
} else {
    window.StepManager = StepManager;
}
