// ====================================
// NEW MATH APPLET - Clean Step-by-Step Implementation
// Uses StepManager for organized state management
// ====================================

// Global StepManager instance
let globalStepManager = null;
let appInitialized = false;

    // Main App Component using StepManager
    const MathLearningAppNew = () => {
        const [renderKey, setRenderKey] = React.useState(0);
    
    // Initialize when component mounts
    React.useEffect(() => {
        
        // Create StepManager instance if not exists
        if (!globalStepManager) {
            const manager = new StepManager();
            globalStepManager = manager;
        }
        
        // Initialize StepManager with lesson script
        if (window.LESSON_SCRIPT && !appInitialized) {
            
            try {
                // Initialize StepManager but DON'T update UI elements yet
                globalStepManager.initialize(window.LESSON_SCRIPT, false); // Pass false to skip UI updates
                
                // Initialize navigation component
                globalStepManager.initializeNavigation(() => {
                    if (globalStepManager && globalStepManager.canProceed) {
                        const success = globalStepManager.nextStep();
                        if (success) {
                            setRenderKey(prev => prev + 1); // Force re-render
                        } else {
                        }
                    } else {
                    }
                });
                
                appInitialized = true;
                
                // Force a re-render to update the UI
                setRenderKey(prev => prev + 1);
                
                // Note: React state update should handle re-rendering
                
                // Force DOM update since React state might not work properly
                setTimeout(() => {
                    const root = document.getElementById('react-root');
                    if (root && globalStepManager && globalStepManager.isInitialized) {
                        // Replace loading message with actual content
                        root.innerHTML = '';
                        const appElement = MathLearningAppNew();
                        const reactRoot = ReactDOM.createRoot(root);
                        reactRoot.render(appElement);
                        
                        // Add navigation to DOM after React component renders
                        setTimeout(() => {
                            if (globalStepManager && globalStepManager.addNavigationToDOM) {
                                globalStepManager.addNavigationToDOM();
                            }
                        }, 100);
                    }
                }, 200);
            } catch (error) {
            }
        } else if (appInitialized) {
        } else {
        }
        
        // Set up periodic check to force updates
        const interval = setInterval(() => {
            if (globalStepManager && globalStepManager.isInitialized && !appInitialized) {
                appInitialized = true;
                setRenderKey(prev => prev + 1);
            }
        }, 500);
        
        // Cleanup interval on unmount
        return () => clearInterval(interval);
    }, []);


    
    // Handle Next button click
    const handleNext = () => {
        
        if (globalStepManager && globalStepManager.canProceed) {
            const success = globalStepManager.nextStep();
            if (success) {
                setRenderKey(prev => prev + 1); // Force re-render
            } else {
            }
        } else {
        }
    };

    // Debug button styles after render
    React.useEffect(() => {
        if (globalStepManager && globalStepManager.isInitialized) {
            setTimeout(() => {
                const button = document.querySelector('.cta-button');
                if (button) {
                    const computedStyle = window.getComputedStyle(button);
                    // Button styles computed successfully
                }
            }, 1000);
        }
    }, [globalStepManager?.isInitialized]);
    
    // Handle MCQ answers
    const handleMCQAnswer = (answerIndex) => {
        if (globalStepManager) {
            const result = globalStepManager.handleUserAction('mcq', { selectedAnswer: answerIndex });
            setRenderKey(prev => prev + 1);
        } else {
        }
    };

    // Make handleMCQAnswer globally accessible
    window.handleMCQAnswer = handleMCQAnswer;
    
    // Handle tap interactions
    const handleTap = (targetId) => {
        if (globalStepManager) {
            globalStepManager.handleUserAction('tap', { targetId });
            setRenderKey(prev => prev + 1);
        }
    };

    // Make handleTap globally accessible
    window.handleTap = handleTap;
    
    // Don't render until initialized
    if (!appInitialized || !globalStepManager) {
        
        // Check if we should be initialized by now
        if (globalStepManager && globalStepManager.isInitialized) {
            appInitialized = true;
        } else {
            return React.createElement('div', {
                style: {
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '24px',
                    background: '#123'
                }
            }, 'Loading StepManager...');
        }
    }


    
    // Get current step info for display
    const currentStepInfo = globalStepManager.getCurrentStepInfo();
    
    
    // Create header component
    const headerElement = React.createElement('div', {
        className: 'header',
        style: {
            position: 'absolute',
            top: '0',
            left: '0',
            right: '0',
            height: '135px', // 12.5% of 1080
            background: 'rgba(42, 78, 128, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
        }
    },
        React.createElement('h1', {
            className: 'title',
            style: {
                color: 'white',
                fontSize: '48px',
                fontWeight: 'bold',
                textAlign: 'center'
            }
        }, window.getTranslatedText ? window.getTranslatedText('appTitle') : 'Short Stacking Method')
    );
    
    // Create left panel component
    const leftPanelElement = React.createElement('div', {
        className: 'left-panel',
        style: {
            position: 'absolute',
            top: '135px', // Below header
            left: '0',
            width: '480px', // 25% of 1920
            height: '945px', // 87.5% of 1080
            background: 'rgba(40, 90, 150, 0.9)',
            zIndex: 50
        }
    },
        // Upper half - Dialogue box
        React.createElement('div', {
            className: 'upper-half',
            style: {
                height: '50%',
                width: '100%',
                position: 'relative'
            }
        },
            React.createElement('div', {
                className: 'dialogue-container',
                style: {
                    position: 'absolute',
                    bottom: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80%',
                    background: 'white',
                    borderRadius: '12px',
                    padding: '20px',
                    textAlign: 'center',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                    zIndex: 60,
                    minHeight: 'auto',
                    height: 'auto'
                }
            },
                React.createElement('div', {
                    style: {
                        color: '#2A3E5A',
                        fontSize: '40px',
                        fontWeight: '500',
                        lineHeight: '1.4'
                    }
                }, currentStepInfo.instruction ? globalStepManager.getTranslatedText(currentStepInfo.instruction) : 'Loading...')
            )
        ),
        
        // Functional area - Character
        React.createElement('div', {
            className: 'functional',
            style: {
                height: '50%',
                width: '100%',
                position: 'relative'
            }
        },
            React.createElement('div', {
                className: 'character-container',
                style: {
                    position: 'absolute',
                    bottom: '0',
                    left: '0',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center'
                }
            },
                React.createElement('img', {
                    src: globalStepManager.currentStep?.type === 'mcq' ? 'assets/character_curious.png' : 'assets/character_neutral.png',
                    alt: 'Math Character',
                    className: 'character-image',
                    id: 'character-image',
                    style: {
                        height: '100%',
                        width: 'auto',
                        objectFit: 'contain',
                        transition: 'none',
                        animation: 'none'
                    }
                })
            )
        )
    );
    
    // Create right panel component
    const rightPanelElement = React.createElement('div', {
        className: 'right-panel',
        style: {
            position: 'absolute',
            top: '135px', // Below header
            left: '480px', // Right of left panel
            width: '1440px', // 75% of 1920
            height: '945px', // 87.5% of 1080
            background: '#2A3E5A',
            zIndex: 50
        }
    },
        // Top row - Top message
        React.createElement('div', {
            className: 'top-row',
            style: {
                height: '10%',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }
        },
            React.createElement('div', {
                style: {
                    color: 'white',
                    fontSize: '30px',
                    fontWeight: '500',
                    textAlign: 'center'
                }
            }, globalStepManager.currentStep ? 
                (globalStepManager.currentStep.type === 'info' ? 'Click Next to continue' :
                 globalStepManager.currentStep.type === 'mcq' ? 'Select your answer below' :
                 globalStepManager.currentStep.type === 'tap' ? 'Tap on the highlighted element' :
                 'Follow the instructions') : 'Loading...'
            )
        ),
        
        // Middle row
        React.createElement('div', {
            className: 'middle-row',
            style: {
                height: '80%',
                width: '100%',
                display: 'flex'
            }
        },
            // Problem board (left)
            React.createElement('div', {
                className: 'problem-board-container',
                style: {
                    width: '50%',
                    height: '100%',
                    padding: '20px'
                }
            },
                React.createElement('div', {
                    id: 'place-value-board',
                    className: 'problem-board',
                    style: {
                        width: '100%',
                        height: '100%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '12px',
                        position: 'relative'
                    }
                })
            ),
            
            // Interaction panel (right)
            React.createElement('div', {
                className: 'interaction-panel-container',
                style: {
                    width: '50%',
                    height: '100%',
                    padding: '20px'
                }
            },
                React.createElement('div', {
                    id: 'mcq-panel',
                    className: 'interaction-panel',
                    style: {
                        width: '100%',
                        height: '100%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '12px',
                        position: 'relative'
                    }
                })
            )
        ),
        
        // Bottom row - Navigation component will handle the Next button
        React.createElement('div', {
            className: 'bottom-row',
            style: {
                height: '10%',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                padding: '20px'
            }
        }
        )
    );
    
    // Debug panel (only show if debug mode is enabled)
    const debugElement = window.APP_CONFIG?.DEBUG_MODE ? React.createElement('div', {
        style: {
            position: 'fixed',
            top: '10px',
            right: '10px',
            background: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: '10px',
            borderRadius: '5px',
            fontSize: '12px',
            zIndex: 1000,
            fontFamily: 'monospace'
        }
    },
        React.createElement('div', {}, `Current Step: ${currentStepInfo.index + 1}`),
        React.createElement('div', {}, `Step ID: ${currentStepInfo.id || 'none'}`),
        React.createElement('div', {}, `Type: ${currentStepInfo.type || 'none'}`),
        React.createElement('div', {}, `Can Proceed: ${currentStepInfo.canProceed}`),
        React.createElement('div', {}, `StepManager: ${globalStepManager.isInitialized ? 'Ready' : 'Loading'}`),
        React.createElement('button', {
            onClick: () => {
            },
            style: {
                marginTop: '5px',
                padding: '2px 5px',
                fontSize: '10px',
                background: '#333',
                color: 'white',
                border: '1px solid #666',
                borderRadius: '3px',
                cursor: 'pointer'
            }
        }, 'Test StepManager')
    ) : null;

    // Main render
    return React.createElement('div', {
        className: 'math-app-container-new',
        style: {
            width: '100%',
            height: '100%',
            position: 'relative'
        }
    },
        headerElement,
        leftPanelElement,
        rightPanelElement,
        debugElement
    );
};

// Initialize the app
const initializeApp = () => {
    
    const root = document.getElementById('react-root');
    if (root) {
        // Check if our mini React is available
        if (typeof React !== 'undefined' && typeof ReactDOM !== 'undefined') {
            try {
                // Create the new app component
                const appElement = MathLearningAppNew();
                
                // Render using our mini ReactDOM
                const reactRoot = ReactDOM.createRoot(root);
                reactRoot.render(appElement);
                
                
                // Initialize components after React renders
                setTimeout(() => {
                    
                    // Initialize Place Value Board
                    if (typeof PlaceValueBoard !== 'undefined') {
                        const placeValueBoardElement = document.getElementById('place-value-board');
                        if (placeValueBoardElement) {
                            const placeValueBoard = new PlaceValueBoard(
                                placeValueBoardElement,
                                {
                                    topNumber: 503,
                                    bottomNumber: 289,
                                    expectedAnswer: 214,
                                    digits: 3
                                }
                            );
                            window.placeValueBoard = placeValueBoard;
                        }
                    }
                    
                    // Initialize MCQ Panel
                    if (typeof MCQPanel !== 'undefined') {
                        const mcqPanelElement = document.getElementById('mcq-panel');
                        if (mcqPanelElement) {
                            const mcqPanel = new MCQPanel(mcqPanelElement);
                            window.mcqPanel = mcqPanel;
                            
                            // Add event listener for MCQ answers
                            mcqPanelElement.addEventListener('mcqAnswer', (event) => {
                                if (window.handleMCQAnswer) {
                                    window.handleMCQAnswer(event.detail.selectedAnswer);
                                } else {
                                }
                            });
                        }
                    }

                    // Add event listener for PlaceValueBoard taps
                    if (typeof PlaceValueBoard !== 'undefined') {
                        const placeValueBoardElement = document.getElementById('place-value-board');
                        if (placeValueBoardElement) {
                            placeValueBoardElement.addEventListener('placeValueTap', (event) => {
                                if (window.handleTap) {
                                    window.handleTap(event.detail.targetId);
                                } else {
                                }
                            });
                        }
                    }
                    
                    
                    // Add navigation to DOM after components are ready
                    if (globalStepManager && globalStepManager.addNavigationToDOM) {
                        globalStepManager.addNavigationToDOM();
                    }
                    
                    // NOW update UI elements after components are ready
                    setTimeout(() => {
                        if (globalStepManager && globalStepManager.isInitialized) {
                            globalStepManager.updateAllElements();
                        } else {
                            // Wait a bit more and try again
                            setTimeout(() => {
                                if (globalStepManager && globalStepManager.isInitialized) {
                                    globalStepManager.updateAllElements();
                                }
                            }, 500);
                        }
                    }, 100);
                    
                }, 500);
                
            } catch (error) {
                // Fallback: render error message
                root.innerHTML = `
                    <div style="color: white; text-align: center; padding: 50px;">
                                            <h1>${window.getTranslatedText ? window.getTranslatedText('appTitle') : 'Short Stacking Method'} - NEW APP</h1>
                    <p>Error initializing new app!</p>
                    <p>Error: ${error.message}</p>
                    </div>
                `;
            }
        } else {
            root.innerHTML = `
                <div style="color: white; text-align: center; padding: 50px;">
                    <h1>${window.getTranslatedText ? window.getTranslatedText('appTitle') : 'Short Stacking Method'} - NEW APP</h1>
                    <p>Mini React not loaded!</p>
                </div>
            `;
        }
    } else {
    }
};

// Make initialization function globally available
window.initializeApp = initializeApp;

// Make StepManager accessible globally for debugging
window.getGlobalStepManager = () => globalStepManager;

// Function to manually update UI elements
window.updateUIElements = () => {
    if (globalStepManager && globalStepManager.isInitialized) {
        globalStepManager.updateAllElements();
        return true;
    } else {
        return false;
    }
};
