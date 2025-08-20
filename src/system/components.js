// ====================================
// COMPONENTS MODULE
// UI Components for the Subtraction Applet
// ====================================

// Place Value Board Component - 4 Columns × 5 Rows Grid
class PlaceValueBoard {
    constructor(container, problemData = null) {
        this.container = container;
        this.problemData = problemData || this.getDefaultProblem();
        this.currentStep = null;
        this.workingValues = {};
        this.splitDisplays = {};
        this.crossMarks = {};
        this.highlights = {};
        this.showHTULabels = false; // Control HTU label visibility

        this.init();
    }

    getDefaultProblem() {
        return {
            topNumber: 503,
            bottomNumber: 289,
            expectedAnswer: 214,
            digits: 3
        };
    }

    init() {
        // Start with Step 1: Show only problem numbers (no HTU labels, no question marks)
        this.render(); // Render first to create DOM elements
        this.toggleRows([0, 1, 2, 3, 4, 5]); // Show all rows
        this.toggleHTULabels(false); // Hide HTU labels

    }

    // Create the grid structure
    createGrid() {
        const grid = document.createElement('div');
        grid.className = 'place-value-grid';
        grid.style.cssText = `
            display: grid;
            grid-template-columns: 60px repeat(${this.problemData.digits}, 1fr);
            grid-template-rows: 1fr 1fr 1fr 1fr 0.3fr 1fr;
            gap: 11px;
            width: 100%;
            height: 100%;
            padding: 20px;
            box-sizing: border-box;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
        `;

        // Create grid cells
        this.createGridCells(grid);

        return grid;
    }

    // Create individual grid cells
    createGridCells(grid) {
        const { topNumber, bottomNumber, digits } = this.problemData;

        // Row 1: HTU labels (only create if showHTULabels is true)
        if (this.showHTULabels) {
            this.createHTULabels(grid, 0);
        }

        // Row 2: Empty row for borrowing explanations
        this.createEmptyRow(grid, 1);

        // Row 3: Top number digits (503)
        this.createSignCell(grid, 2, 0, '');
        this.createDigitCell(grid, 2, 1, Math.floor(topNumber / 100) % 10, 'hundreds');
        this.createDigitCell(grid, 2, 2, Math.floor(topNumber / 10) % 10, 'tens');
        this.createDigitCell(grid, 2, 3, topNumber % 10, 'units');

        // Row 4: Bottom number digits (289)
        this.createSignCell(grid, 3, 0, '-');
        this.createDigitCell(grid, 3, 1, Math.floor(bottomNumber / 100) % 10, 'hundreds');
        this.createDigitCell(grid, 3, 2, Math.floor(bottomNumber / 10) % 10, 'tens');
        this.createDigitCell(grid, 3, 3, bottomNumber % 10, 'units');

        // Row 5: Minus line
        this.createMinusLine(grid, 4);

        // Row 6: Answer row (will be used in future steps)
        this.createAnswerRow(grid, 5);
    }

    // Create HTU labels row with color coding
    createHTULabels(grid, row) {
        // First cell (empty)
        const emptyCell = document.createElement('div');
        emptyCell.className = 'grid-cell empty-cell';
        emptyCell.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            background: transparent;
            border: none;
            position: relative;
        `;
        emptyCell.dataset.row = row;
        emptyCell.dataset.col = 0;
        emptyCell.dataset.type = 'empty';
        grid.appendChild(emptyCell);

        // H label - Yellow
        const hLabel = document.createElement('div');
        hLabel.className = 'grid-cell h-label';
        hLabel.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 60px;
            font-weight: bold;
            color: #FFD700;
            background: transparent;
            border: none;
            position: relative;
            grid-row: ${row + 1};
            grid-column: 2;
        `;
        hLabel.textContent = 'H';
        hLabel.dataset.row = row;
        hLabel.dataset.col = 1;
        hLabel.dataset.type = 'label';
        grid.appendChild(hLabel);

        // T label - Pink
        const tLabel = document.createElement('div');
        tLabel.className = 'grid-cell t-label';
        tLabel.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 60px;
            font-weight: bold;
            color: #FF69B4;
            background: transparent;
            border: none;
            position: relative;
            grid-row: ${row + 1};
            grid-column: 3;
        `;
        tLabel.textContent = 'T';
        tLabel.dataset.row = row;
        tLabel.dataset.col = 2;
        tLabel.dataset.type = 'label';
        grid.appendChild(tLabel);

        // U label - Light Blue
        const uLabel = document.createElement('div');
        uLabel.className = 'grid-cell u-label';
        uLabel.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 60px;
            font-weight: bold;
            color: #87CEEB;
            background: transparent;
            border: none;
            position: relative;
            grid-row: ${row + 1};
            grid-column: 4;
        `;
        uLabel.textContent = 'U';
        uLabel.dataset.row = row;
        uLabel.dataset.col = 3;
        uLabel.dataset.type = 'label';
        grid.appendChild(uLabel);
    }

    // Create sign cell (minus or empty)
    createSignCell(grid, row, col, content) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell sign-cell';
        cell.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 60px;
            font-weight: bold;
            color: white;
            background: transparent;
            border: none;
            position: relative;
            grid-row: ${row + 1};
            grid-column: ${col + 1};
        `;
        cell.textContent = content;
        cell.dataset.row = row;
        cell.dataset.col = col;
        cell.dataset.type = 'sign';

        grid.appendChild(cell);
    }

    // Create digit cell with color-coded place values
    createDigitCell(grid, row, col, digit, placeValue) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell digit-cell';

        // Color code based on place value - Step 0: all white, later steps: color-coded
        let digitColor = 'white'; // Default to white for Step 0
        if (this.currentStep && this.currentStep.id !== 'intro-1') {
            // Only apply color coding after Step 0
            if (placeValue === 'hundreds') {
                digitColor = '#FFD700'; // Yellow
            } else if (placeValue === 'tens') {
                digitColor = '#FF69B4'; // Pink
            } else if (placeValue === 'units') {
                digitColor = '#87CEEB'; // Light Blue
            }
        }



        cell.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 60px;
            font-weight: bold;
            color: ${digitColor};
            background: transparent;
            border: none;
            position: relative;
            cursor: pointer;
            transition: all 0.3s ease;
            grid-row: ${row + 1};
            grid-column: ${col + 1};
        `;
        cell.textContent = digit;
        cell.dataset.row = row;
        cell.dataset.col = col;
        cell.dataset.type = 'digit';
        cell.dataset.placeValue = placeValue;
        cell.dataset.originalValue = digit;

        // Add click handler for interaction
        cell.addEventListener('click', () => this.handleDigitClick(cell));

        grid.appendChild(cell);
    }

    // Create empty row for borrowing explanations
    createEmptyRow(grid, row) {
        for (let col = 0; col < 4; col++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell empty-cell';
            cell.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: center;
                background: transparent;
                border: none;
                position: relative;
                grid-row: ${row + 1};
                grid-column: ${col + 1};
            `;
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.dataset.type = 'empty';

            grid.appendChild(cell);
        }
    }

    // Create minus line
    createMinusLine(grid, row) {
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

    // Create answer row (empty for Step 1)
    createAnswerRow(grid, row) {
        this.createSignCell(grid, row, 0, '');
        this.createDigitCell(grid, row, 1, '', 'answer-hundreds');
        this.createDigitCell(grid, row, 2, '', 'answer-tens');
        this.createDigitCell(grid, row, 3, '', 'answer-units');
    }

    // Handle digit clicks
    handleDigitClick(cell) {
        const placeValue = cell.dataset.placeValue;
        const originalValue = parseInt(cell.dataset.originalValue);

        // Play click sound
        if (window.globalAudioManager) {
            window.globalAudioManager.playClick();
        }

        // Emit custom event for parent component
        const event = new CustomEvent('digitClick', {
            detail: { placeValue, originalValue, cell }
        });
        this.container.dispatchEvent(event);
    }

    // Update working values
    updateWorkingValues(workingValues) {
        this.workingValues = { ...workingValues };
        this.updateDisplay();
    }

    // Update split displays (e.g., "4+1", "9+1")
    updateSplitDisplays(splitDisplays) {
        this.splitDisplays = { ...splitDisplays };
        this.updateDisplay();
    }

    // Add cross marks for borrowing
    addCrossMark(row, col, color = 'red') {
        const cell = this.container.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        if (!cell) return;

        // Remove existing cross mark
        this.removeCrossMark(row, col);

        // Create cross mark overlay
        const crossMark = document.createElement('div');
        crossMark.className = 'cross-mark';
        crossMark.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 120%;
            height: 4px;
            background: ${color};
            transform: translate(-50%, -50%) rotate(45deg);
            z-index: 3;
            pointer-events: none;
        `;

        cell.appendChild(crossMark);
        this.crossMarks[`${row}-${col}`] = crossMark;
    }

    // Remove cross mark
    removeCrossMark(row, col) {
        const key = `${row}-${col}`;
        if (this.crossMarks[key]) {
            this.crossMarks[key].remove();
            delete this.crossMarks[key];
        }
    }

    // Highlight specific column or digit
    highlightElement(selector, highlightType) {
        const elements = this.container.querySelectorAll(selector);
        elements.forEach(element => {
            element.style.border = '2px solid red';
            element.style.background = 'rgba(255, 0, 0, 0.2)';
        });

        this.highlights[selector] = highlightType;
    }

    // Remove highlights
    removeHighlights() {
        Object.keys(this.highlights).forEach(selector => {
            const elements = this.container.querySelectorAll(selector);
            elements.forEach(element => {
                element.style.border = '2px solid rgba(255, 255, 255, 0.3)';
                element.style.background = 'rgba(255, 255, 255, 0.1)';
            });
        });
        this.highlights = {};
    }

    // Update display based on current state
    updateDisplay() {
        // Update working values in answer row
        if (this.workingValues.U) {
            const answerUnits = this.container.querySelector('[data-place-value="answer-units"]');
            if (answerUnits) {
                answerUnits.textContent = this.workingValues.U.result || '?';
            }
        }

        if (this.workingValues.T) {
            const answerTens = this.container.querySelector('[data-place-value="answer-tens"]');
            if (answerTens) {
                answerTens.textContent = this.workingValues.T.result || '?';
            }
        }

        if (this.workingValues.H) {
            const answerHundreds = this.container.querySelector('[data-place-value="answer-hundreds"]');
            if (answerHundreds) {
                answerHundreds.textContent = this.workingValues.H.result || '?';
            }
        }

        // Update split displays in row 2
        if (this.splitDisplays.H) {
            const hundredsSplit = this.container.querySelector('[data-row="1"][data-col="1"]');
            if (hundredsSplit) {
                hundredsSplit.textContent = this.splitDisplays.H;
                hundredsSplit.style.background = 'rgba(255, 255, 255, 0.2)';
                hundredsSplit.style.color = 'yellow';
                hundredsSplit.style.fontSize = '24px';
            }
        }

        if (this.splitDisplays.T) {
            const tensSplit = this.container.querySelector('[data-row="1"][data-col="2"]');
            if (tensSplit) {
                tensSplit.textContent = this.splitDisplays.T;
                tensSplit.style.background = 'rgba(255, 255, 255, 0.2)';
                tensSplit.style.color = 'yellow';
                tensSplit.style.fontSize = '24px';
            }
        }
    }

    // Render the component
    render() {
        this.container.innerHTML = '';
        const grid = this.createGrid();
        this.container.appendChild(grid);
    }

    // Update the component
    update(stepData) {
        this.currentStep = stepData;

        // Apply step-specific updates
        if (stepData.board && stepData.board.highlight) {
            this.removeHighlights();
            // Handle highlight data from lesson script
            if (stepData.board.highlight.columns) {
                stepData.board.highlight.columns.forEach(column => {
                    this.highlightElement(`[data-place-value*="${column.toLowerCase()}"]`, 'active');
                });
            }
        }

        if (stepData.crossMarks) {
            stepData.crossMarks.forEach(mark => {
                this.addCrossMark(mark.row, mark.col, mark.color);
            });
        }

        if (stepData.workingValues) {
            this.updateWorkingValues(stepData.workingValues);
        }

        if (stepData.splitDisplays) {
            this.updateSplitDisplays(stepData.splitDisplays);
        }

        // Handle HTU labels visibility based on step
        if (stepData.id === 'intro-1') {
            this.toggleHTULabels(false); // Hide HTU labels for Step 0
        } else if (stepData.id === 'intro-2') {
            this.toggleHTULabels(true); // Show HTU labels for Step 1
        }

        // Re-render first to ensure DOM is fresh
        this.render();

        // Remove any previous overlays/highlights created by us
        this.removeUnitsColumnOverlay();

        // After render, add step-specific overlays so they persist
        if (stepData.id === 'tap-minus-units-1') {
            this.addMinusButton();
            this.addUnitsColumnOverlayGrid();
        }
        
        // For MCQ step after minus button, preserve the minus button and overlay
        if (stepData.id === 'cant-take-9-from-3') {
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable
            this.addUnitsColumnOverlayGrid();
            // Update to show clicked state
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For tens borrowing step, preserve minus button/overlay and add tens digit highlight
        if (stepData.id === 'tap-borrow-tens') {
            // Preserve minus button and units overlay from earlier steps
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable
            this.addUnitsColumnOverlayGrid();
            
            // Add clickable highlight on tens digit
            this.addTensDigitHighlight();
            
            // Update visual states after elements are created
            setTimeout(() => {
                this.updateOverlayGridBorder(); // Red dotted border
            }, 100);
        }
        
        // For tens zero MCQ step, preserve all previous highlights
        if (stepData.id === 'tens-is-zero-mcq') {
            // Preserve minus button and units overlay from earlier steps
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable during MCQ
            this.addUnitsColumnOverlayGrid();
            
            // Preserve tens digit highlight
            this.addTensDigitHighlight(true); // Pass true to indicate clicked state
            
            // Update visual states after elements are created
            setTimeout(() => {
                this.updateOverlayGridBorder(); // Red dotted border
            }, 100);
        }
        
        // For hundreds borrowing step, preserve all previous highlights and add hundreds digit highlight
        if (stepData.id === 'tap-borrow-hundreds') {
            // Preserve all previous elements
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable
            this.addUnitsColumnOverlayGrid();
            this.addTensDigitHighlight(true);
            
            // Add clickable highlight on hundreds digit
            this.addHundredsDigitHighlight();
            
            // Update visual states
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For hundreds split info step, preserve all highlights and show split display
        if (stepData.id === 'info-split-hundreds') {
            // Preserve all previous elements
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable
            this.addUnitsColumnOverlayGrid();
            this.addTensDigitHighlight(true);
            this.addHundredsDigitHighlight(true); // Clicked state
            
            // Show split display and strike-through (initial split showing 4+1)
            this.showHundredsSplit(false);
            
            // Update visual states
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For tens becomes MCQ step, preserve all highlights and show split display
        if (stepData.id === 'tens-becomes-mcq') {
            // Preserve all previous elements
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable during MCQ
            this.addUnitsColumnOverlayGrid();
            this.addTensDigitHighlight(true);
            this.addHundredsDigitHighlight(true); // Clicked state
            
            // Show split display and strike-through (still showing 4+1, borrowing hasn't happened yet)
            this.showHundredsSplit(false);
            
            // Update visual states
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For tap-borrow-tens-to-units step: Change 0 to 10 and make it clickable
        if (stepData.id === 'tap-borrow-tens-to-units') {
            // Preserve all previous elements
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable
            this.addUnitsColumnOverlayGrid();
            this.addHundredsDigitHighlight(true); // Keep hundreds highlight (clicked state)
            
            // Show split display and strike-through for hundreds (after borrowing started)
            this.showHundredsSplit(true);
            
            // Change 0 to 10 in tens place
            this.updateTensDigitTo10();
            
            // Add clickable highlight on the new "10" 
            this.addTensDigitHighlight();
            
            // Update visual states
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For info-split-tens step: Show 9+1 above 10
        if (stepData.id === 'info-split-tens') {
            // Preserve all previous elements
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable
            this.addUnitsColumnOverlayGrid();
            this.addHundredsDigitHighlight(true); // Keep hundreds highlight (clicked state)
            
            // Show split displays for both hundreds and tens (after borrowing)
            this.showHundredsSplit(true);
            this.updateTensDigitTo10();
            this.showTensSplit();
            
            // Add tens highlight AFTER updating to 10 to ensure it appears
            this.addTensDigitHighlight(true); // Keep tens highlight (clicked state)
            
            // Update visual states
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For units becomes MCQ step, preserve all visual elements
        if (stepData.id === 'units-becomes-mcq') {
            // Preserve all previous elements
            this.addMinusButton(true, false); // Pass true for clicked state, false for non-clickable during MCQ
            this.addUnitsColumnOverlayGrid();
            this.addHundredsDigitHighlight(true); // Keep hundreds highlight (clicked state)
            
            // Show split displays for both hundreds and tens (after borrowing)
            this.showHundredsSplit(true);
            this.updateTensDigitTo10();
            this.showTensSplit();
            
            // Add tens highlight AFTER updating to 10 to ensure it appears
            this.addTensDigitHighlight(true); // Keep tens highlight (clicked state)
            
            // Update visual states
            setTimeout(() => {
                this.updateOverlayGridBorder();
            }, 100);
        }
        
        // For final units subtraction step, show completed borrowing state
        if (stepData.id === 'tap-minus-units-2') {
            // Preserve all previous elements but with final states
            this.addMinusButton(false); // Reset minus button to clickable state
            this.addUnitsColumnOverlayGrid();
            this.addHundredsDigitHighlight(true); // Keep hundreds highlight (clicked state)
            
            // Show split displays for both hundreds and tens (after borrowing)
            this.showHundredsSplit(true);
            this.updateTensDigitTo10();
            this.showTensSplit();
            
            // Add tens highlight AFTER updating to 10 to ensure it appears
            this.addTensDigitHighlight(true); // Keep tens highlight (clicked state)
            
            // Update units digit to show borrowed amount
            this.updateUnitsDigitTo13();
            
            // Change units overlay to white outline
            this.updateUnitsColumnOverlayToWhite();
            
            // Change the tens split from "9+1" to "9" (showing remaining after borrowing 1)
            const tensSplitCell = this.container.querySelector('[data-row="1"][data-col="2"]');
            if (tensSplitCell) {
                tensSplitCell.textContent = '9';
                tensSplitCell.style.cssText += `
                    color: #FF69B4;
                    font-size: 60px;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;
            }
            
            // Keep tens digit as "10" with highlight and strike-through (don't change it)
            
            // Update visual states
            setTimeout(() => {
                // Don't call updateOverlayGridBorder as we want white outline
            }, 100);
        }
        
        // For compute units MCQ step, preserve elements but remove highlight boxes
        if (stepData.id === 'compute-units') {
            // Preserve visual elements but without highlight boxes, make minus button red (clicked) but non-clickable
            this.addMinusButton(true, false); // Pass true for clicked state (red), false for non-clickable
            this.addUnitsColumnOverlayGrid();
            
            // Show split displays for hundreds (keep strike-through on 5)
            this.showHundredsSplit(true);
            
            // Show tens as "10" with strike-through but NO highlight box
            this.updateTensDigitTo10();
            this.showTensSplit();
            
            // Update units digit to show borrowed amount
            this.updateUnitsDigitTo13();
            
            // Change units overlay to white outline
            this.updateUnitsColumnOverlayToWhite();
            
            // Change the tens split from "9+1" to "9" (showing remaining after borrowing 1)
            const tensSplitCell = this.container.querySelector('[data-row="1"][data-col="2"]');
            if (tensSplitCell) {
                tensSplitCell.textContent = '9';
                tensSplitCell.style.cssText += `
                    color: #FF69B4;
                    font-size: 60px;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;
            }
            
            // Update visual states
            setTimeout(() => {
                // Don't call updateOverlayGridBorder as we want white outline
            }, 100);
        }

        // For tap-minus-tens step: Preserve all previous elements and add tens overlay/button
        if (stepData.id === 'tap-minus-tens') {
            // Preserve all previous visual elements from units computation
            this.showHundredsSplit(true); // Keep "4" above struck-through "5"
            this.updateTensDigitTo10(); // Keep "10" in tens place
            this.showTensSplit(); // Keep "9" above struck-through "10"
            this.updateUnitsDigitTo13(); // Keep "13" in units place
            
            // Populate the units answer from previous step
            this.populateUnitsAnswer('4');
            
            // Add tens column overlay and minus button
            this.addTensColumnOverlayGrid();
            this.addTensMinusButton();
        }

        // For compute-tens MCQ step: Preserve all elements with clicked tens minus button (deactivated)
        if (stepData.id === 'compute-tens') {
            // Preserve all previous visual elements from units computation
            this.showHundredsSplit(true); // Keep "4" above struck-through "5"
            this.updateTensDigitTo10(); // Keep "10" in tens place
            this.showTensSplit(); // Keep "9" above struck-through "10"
            this.updateUnitsDigitTo13(); // Keep "13" in units place
            
            // Populate the units answer from previous step
            this.populateUnitsAnswer('4');
            
            // Add tens column overlay and clicked minus button (non-clickable during MCQ)
            this.addTensColumnOverlayGrid();
            this.addTensMinusButton(true, false); // Clicked state but not clickable during MCQ
        }

        // For tap-minus-hundreds step: Preserve all previous elements and add hundreds overlay/button
        if (stepData.id === 'tap-minus-hundreds') {
            // Preserve all previous visual elements from previous computations
            this.showHundredsSplit(true); // Keep "4" above struck-through "5"
            this.updateTensDigitTo10(); // Keep "10" in tens place
            this.showTensSplit(); // Keep "9" above struck-through "10"
            this.updateUnitsDigitTo13(); // Keep "13" in units place
            
            // Populate the previous answers
            this.populateUnitsAnswer('4');
            this.populateTensAnswer('1');
            
            // Add hundreds column overlay and minus button
            this.addHundredsColumnOverlayGrid();
            this.addHundredsMinusButton();
        }

        // For compute-hundreds MCQ step: Preserve all elements with clicked hundreds minus button (deactivated)
        if (stepData.id === 'compute-hundreds') {
            // Preserve all previous visual elements from previous computations
            this.showHundredsSplit(true); // Keep "4" above struck-through "5"
            this.updateTensDigitTo10(); // Keep "10" in tens place
            this.showTensSplit(); // Keep "9" above struck-through "10"
            this.updateUnitsDigitTo13(); // Keep "13" in units place
            
            // Populate the previous answers
            this.populateUnitsAnswer('4');
            this.populateTensAnswer('1');
            
            // Add hundreds column overlay and clicked minus button (non-clickable during MCQ)
            this.addHundredsColumnOverlayGrid();
            this.addHundredsMinusButton(true, false); // Clicked state but not clickable during MCQ
        }

        // For final completion step: Show all elements but remove overlays/buttons
        if (stepData.id === 'final') {
            // Keep all visual elements from the computation
            this.showHundredsSplit(true); // Keep "4" above struck-through "5"
            this.updateTensDigitTo10(); // Keep "10" in tens place
            this.showTensSplit(); // Keep "9" above struck-through "10"
            this.updateUnitsDigitTo13(); // Keep "13" in units place
            
            // Show all final answers
            this.populateUnitsAnswer('4');
            this.populateTensAnswer('1');
            this.populateHundredsAnswer('2');
            
            // Remove any overlay grids and minus buttons
            this.removeAllOverlays();
        }
    }

    // Add minus button positioned in top right corner of overlay grid
    addMinusButton(isClicked = false, isClickable = true) {
        if (!this.container) return;

        // Find the place value grid to position the button relative to it
        const placeValueGrid = this.container.querySelector('.place-value-grid');
        if (!placeValueGrid) return;

        // Create the minus button container (white rounded rectangle)
        const minusButtonContainer = document.createElement('div');
        minusButtonContainer.className = 'minus-button-container';
        
        // Set initial background based on clicked state
        const containerBg = isClicked ? '#ffebee' : 'white';
        
        // Add yellow glow highlight when clickable and not clicked
        const glowEffect = (isClickable && !isClicked) ? `
            box-shadow: 0 0 15px #FFD700, 0 0 25px #FFD700, 0 0 35px #FFD700;
            animation: minusButtonGlow 2s ease-in-out infinite;
        ` : '';
        
        minusButtonContainer.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            width: 60px;
            height: 60px;
            background: ${containerBg};
            border: 2px solid ${isClickable && !isClicked ? '#FFD700' : 'white'};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 102;
            cursor: ${isClickable ? 'pointer' : 'not-allowed'};
            pointer-events: ${isClickable ? 'auto' : 'none'};
            transition: all 0.3s ease;
            ${glowEffect}
        `;

        // Create the minus button (black circle with white minus sign)
        const minusButton = document.createElement('div');
        minusButton.className = 'minus-button';
        
        // Set initial button color based on clicked state
        const buttonBg = isClicked ? '#e74c3c' : '#000000';
        minusButton.style.cssText = `
            width: 40px;
            height: 40px;
            background: ${buttonBg};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 30px;
            font-weight: bold;
            cursor: ${isClickable ? 'pointer' : 'not-allowed'};
            pointer-events: ${isClickable ? 'auto' : 'none'};
            transition: all 0.3s ease;
        `;
        minusButton.textContent = '−'; // Using proper minus sign
        minusButton.dataset.targetId = 'minus-U';

        // Track if button has been clicked
        let buttonClicked = isClicked;

        // Add hover effects
        minusButtonContainer.addEventListener('mouseenter', () => {
            if (!buttonClicked && isClickable) {
                minusButtonContainer.style.transform = 'scale(1.1)';
            minusButton.style.background = '#333333';
            }
        });

        minusButtonContainer.addEventListener('mouseleave', () => {
            if (!buttonClicked && isClickable) {
                minusButtonContainer.style.transform = 'scale(1)';
            minusButton.style.background = '#000000';
            }
        });

        // Add click handler only if clickable
        if (isClickable) {
        minusButton.addEventListener('click', () => {
            
            // Play click sound
            if (window.globalAudioManager) {
                window.globalAudioManager.playClick();
            }
            
            // Mark as clicked to prevent hover effects
            buttonClicked = true;
            
            // Change button appearance to red when clicked
            minusButton.style.background = '#e74c3c'; // Red color
            minusButtonContainer.style.background = '#ffebee'; // Light red background
            minusButtonContainer.style.transform = 'scale(1)'; // Reset scale
            
            // Update the overlay grid border to white and red
            this.updateOverlayGridBorder();
            
            // Emit tap event
            const event = new CustomEvent('placeValueTap', {
                detail: { targetId: 'minus-U' }
            });
            this.container.dispatchEvent(event);
        });
        } else {
            // When not clickable, keep normal appearance but disable interaction
            minusButtonContainer.style.cursor = 'not-allowed'; // Show not-allowed cursor
        }

        // Add the button to the container
        minusButtonContainer.appendChild(minusButton);
        // Position relative to the main container, not a specific column
        this.container.appendChild(minusButtonContainer);
    }

    // Add tens minus button positioned in top right corner of tens column overlay
    addTensMinusButton(isClicked = false, isClickable = true) {
        if (!this.container) return;

        // Find the place value grid to position the button relative to it
        const placeValueGrid = this.container.querySelector('.place-value-grid');
        if (!placeValueGrid) return;

        // Create the minus button container (white rounded rectangle)
        const minusButtonContainer = document.createElement('div');
        minusButtonContainer.className = 'tens-minus-button-container';
        
        // Add yellow glow highlight when clickable and not clicked
        const glowEffect = (isClickable && !isClicked) ? `
            box-shadow: 0 0 15px #FFD700, 0 0 25px #FFD700, 0 0 35px #FFD700;
            animation: minusButtonGlow 2s ease-in-out infinite;
        ` : '';
        
        minusButtonContainer.style.cssText = `
            position: absolute;
            top: 10px;
            right: calc(20px + (100% - 60px - 40px - 33px) / 3 + 11px - 10px);
            width: 60px;
            height: 60px;
            background: ${isClicked ? '#ffebee' : 'white'};
            border: 2px solid ${isClickable && !isClicked ? '#FFD700' : 'white'};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 200;
            cursor: ${isClickable ? 'pointer' : 'not-allowed'};
            pointer-events: ${isClickable ? 'auto' : 'none'};
            transition: all 0.3s ease;
            ${glowEffect}
        `;

        // Create the actual minus symbol
        const minusButton = document.createElement('div');
        minusButton.textContent = '−';
        minusButton.style.cssText = `
            font-size: 30px;
            font-weight: bold;
            color: white;
            background: ${isClicked ? '#e74c3c' : '#000000'};
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            pointer-events: ${isClickable ? 'auto' : 'none'};
        `;

        // Track if button has been clicked
        let buttonClicked = isClicked;

        // Add hover effects only if clickable
        minusButtonContainer.addEventListener('mouseenter', () => {
            if (!buttonClicked && isClickable) {
                minusButtonContainer.style.transform = 'scale(1.1)';
                minusButton.style.background = '#333333';
            }
        });

        minusButtonContainer.addEventListener('mouseleave', () => {
            if (!buttonClicked && isClickable) {
                minusButtonContainer.style.transform = 'scale(1)';
                minusButton.style.background = '#000000';
            }
        });

        // Add click handler only if clickable
        if (isClickable) {
            minusButtonContainer.addEventListener('click', () => {
                
                // Play click sound
                if (window.globalAudioManager) {
                    window.globalAudioManager.playClick();
                }
                
                // Mark as clicked to prevent hover effects
                buttonClicked = true;
                
                // Change button appearance to red when clicked
                minusButton.style.background = '#e74c3c'; // Red color
                minusButtonContainer.style.background = '#ffebee'; // Light red background
                minusButtonContainer.style.transform = 'scale(1)'; // Reset scale
                
                // Emit tap event
                const event = new CustomEvent('placeValueTap', {
                    detail: { targetId: 'minus-T' }
                });
                this.container.dispatchEvent(event);
            });
        } else {
            // When not clickable, keep normal appearance but disable interaction
            minusButtonContainer.style.cursor = 'not-allowed'; // Show not-allowed cursor
        }

        // Add the button to the container
        minusButtonContainer.appendChild(minusButton);
        // Position relative to the main container, not a specific column
        this.container.appendChild(minusButtonContainer);
    }

    // Add hundreds minus button positioned in top right corner of hundreds column overlay
    addHundredsMinusButton(isClicked = false, isClickable = true) {
        if (!this.container) return;

        // Find the place value grid to position the button relative to it
        const placeValueGrid = this.container.querySelector('.place-value-grid');
        if (!placeValueGrid) return;

        // Create the minus button container (white rounded rectangle)
        const minusButtonContainer = document.createElement('div');
        minusButtonContainer.className = 'hundreds-minus-button-container';
        
        // Add yellow glow highlight when clickable and not clicked
        const glowEffect = (isClickable && !isClicked) ? `
            box-shadow: 0 0 15px #FFD700, 0 0 25px #FFD700, 0 0 35px #FFD700;
            animation: minusButtonGlow 2s ease-in-out infinite;
        ` : '';
        
        minusButtonContainer.style.cssText = `
            position: absolute;
            top: 10px;
            right: calc(20px + 2 * ((100% - 60px - 40px - 33px) / 3 + 11px) - 10px);
            width: 60px;
            height: 60px;
            background: ${isClicked ? '#ffebee' : 'white'};
            border: 2px solid ${isClickable && !isClicked ? '#FFD700' : 'white'};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 200;
            cursor: ${isClickable ? 'pointer' : 'not-allowed'};
            pointer-events: ${isClickable ? 'auto' : 'none'};
            transition: all 0.3s ease;
            ${glowEffect}
        `;

        // Create the actual minus symbol
        const minusButton = document.createElement('div');
        minusButton.textContent = '−';
        minusButton.style.cssText = `
            font-size: 30px;
            font-weight: bold;
            color: white;
            background: ${isClicked ? '#e74c3c' : '#000000'};
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            pointer-events: ${isClickable ? 'auto' : 'none'};
        `;

        // Track if button has been clicked
        let buttonClicked = isClicked;

        // Add hover effects only if clickable
        minusButtonContainer.addEventListener('mouseenter', () => {
            if (!buttonClicked && isClickable) {
                minusButtonContainer.style.transform = 'scale(1.1)';
                minusButton.style.background = '#333333';
            }
        });

        minusButtonContainer.addEventListener('mouseleave', () => {
            if (!buttonClicked && isClickable) {
                minusButtonContainer.style.transform = 'scale(1)';
                minusButton.style.background = '#000000';
            }
        });

        // Add click handler only if clickable
        if (isClickable) {
            minusButtonContainer.addEventListener('click', () => {
                
                // Play click sound
                if (window.globalAudioManager) {
                    window.globalAudioManager.playClick();
                }
                
                // Mark as clicked to prevent hover effects
                buttonClicked = true;
                
                // Change button appearance to red when clicked
                minusButton.style.background = '#e74c3c'; // Red color
                minusButtonContainer.style.background = '#ffebee'; // Light red background
                minusButtonContainer.style.transform = 'scale(1)'; // Reset scale
                
                // Emit tap event
                const event = new CustomEvent('placeValueTap', {
                    detail: { targetId: 'minus-H' }
                });
                this.container.dispatchEvent(event);
            });
        } else {
            // When not clickable, keep normal appearance but disable interaction
            minusButtonContainer.style.cursor = 'not-allowed'; // Show not-allowed cursor
        }

        // Add the button to the container
        minusButtonContainer.appendChild(minusButton);
        // Position relative to the main container, not a specific column
        this.container.appendChild(minusButtonContainer);
    }

    // Add clickable highlight overlay on tens digit (0)
    addTensDigitHighlight(isClicked = false) {
        if (!this.container) return;

        // Find the tens digit cell (row 2, col 2 - the "0")
        const tensDigit = this.container.querySelector('[data-row="2"][data-col="2"]');
        if (!tensDigit) return;

        // Create highlight overlay for the tens digit
        const tensHighlight = document.createElement('div');
        tensHighlight.className = 'tens-digit-highlight';
        
        // Set color based on clicked state
        const borderColor = isClicked ? '#e74c3c' : '#FFD700'; // Red if clicked, yellow if not
        const backgroundColor = isClicked ? 'rgba(231, 76, 60, 0.1)' : 'rgba(255, 215, 0, 0.2)';
        
        tensHighlight.style.cssText = `
            position: absolute;
            top: -8px;
            left: -3px;
            right: -3px;
            bottom: -8px;
            border: 3px solid ${borderColor};
            border-radius: 12px;
            background: ${backgroundColor};
            pointer-events: ${isClicked ? 'none' : 'auto'};
            cursor: ${isClicked ? 'default' : 'pointer'};
            z-index: 10;
            transition: all 0.3s ease;
            ${!isClicked ? `
                box-shadow: 0 0 15px ${borderColor}, 0 0 25px ${borderColor}, 0 0 35px ${borderColor};
                animation: tensHighlightBlink 2s ease-in-out infinite;
            ` : ''}
        `;

        // Add click handler only if not already clicked
        if (!isClicked) {
            tensHighlight.addEventListener('click', () => {
                
                // Play click sound
                if (window.globalAudioManager) {
                    window.globalAudioManager.playClick();
                }
                
                // Change appearance to clicked state
                tensHighlight.style.border = '3px solid #e74c3c';
                tensHighlight.style.background = 'rgba(231, 76, 60, 0.1)';
                tensHighlight.style.cursor = 'default';
                tensHighlight.style.pointerEvents = 'none';
                
                // Emit tap event
                const event = new CustomEvent('placeValueTap', {
                    detail: { targetId: 'digit-T' }
                });
                this.container.dispatchEvent(event);
            });

            // Add hover effect
            tensHighlight.addEventListener('mouseenter', () => {
                tensHighlight.style.transform = 'scale(1.05)';
                tensHighlight.style.background = 'rgba(255, 215, 0, 0.3)';
            });

            tensHighlight.addEventListener('mouseleave', () => {
                tensHighlight.style.transform = 'scale(1)';
                tensHighlight.style.background = 'rgba(255, 215, 0, 0.2)';
            });
        }

        // Ensure the tens digit cell has relative positioning for the absolute highlight
        tensDigit.style.position = 'relative';
        
        // Add the highlight to the tens digit cell
        tensDigit.appendChild(tensHighlight);
        
    }

    // Add clickable highlight overlay on hundreds digit (5)
    addHundredsDigitHighlight(isClicked = false) {
        if (!this.container) return;

        // Find the hundreds digit cell (row 2, col 1 - the "5")
        const hundredsDigit = this.container.querySelector('[data-row="2"][data-col="1"]');
        if (!hundredsDigit) return;

        // Create highlight overlay for the hundreds digit
        const hundredsHighlight = document.createElement('div');
        hundredsHighlight.className = 'hundreds-digit-highlight';
        
        // Set color based on clicked state
        const borderColor = isClicked ? '#e74c3c' : '#FFD700'; // Red if clicked, yellow if not
        const backgroundColor = isClicked ? 'rgba(231, 76, 60, 0.1)' : 'rgba(255, 215, 0, 0.2)';
        
        hundredsHighlight.style.cssText = `
            position: absolute;
            top: -8px;
            left: -3px;
            right: -3px;
            bottom: -8px;
            border: 3px solid ${borderColor};
            border-radius: 12px;
            background: ${backgroundColor};
            pointer-events: ${isClicked ? 'none' : 'auto'};
            cursor: ${isClicked ? 'default' : 'pointer'};
            z-index: 10;
            transition: all 0.3s ease;
            ${!isClicked ? `
                box-shadow: 0 0 15px ${borderColor}, 0 0 25px ${borderColor}, 0 0 35px ${borderColor};
                animation: hundredsHighlightBlink 2s ease-in-out infinite;
            ` : ''}
        `;

        // Add click handler only if not already clicked
        if (!isClicked) {
            hundredsHighlight.addEventListener('click', () => {
                
                // Play click sound
                if (window.globalAudioManager) {
                    window.globalAudioManager.playClick();
                }
                
                // Change appearance to clicked state
                hundredsHighlight.style.border = '3px solid #e74c3c';
                hundredsHighlight.style.background = 'rgba(231, 76, 60, 0.1)';
                hundredsHighlight.style.cursor = 'default';
                hundredsHighlight.style.pointerEvents = 'none';
                
                // Emit tap event
                const event = new CustomEvent('placeValueTap', {
                    detail: { targetId: 'digit-H' }
                });
                this.container.dispatchEvent(event);
            });

            // Add hover effect
            hundredsHighlight.addEventListener('mouseenter', () => {
                hundredsHighlight.style.transform = 'scale(1.05)';
                hundredsHighlight.style.background = 'rgba(255, 215, 0, 0.3)';
            });

            hundredsHighlight.addEventListener('mouseleave', () => {
                hundredsHighlight.style.transform = 'scale(1)';
                hundredsHighlight.style.background = 'rgba(255, 215, 0, 0.2)';
            });
        }

        // Add the highlight to the hundreds digit cell
        hundredsDigit.appendChild(hundredsHighlight);
    }

    // Show hundreds split display (4+1 above 5, strike-through on 5)
    showHundredsSplit(afterBorrowing = false) {
        if (!this.container) return;

        // Find the hundreds digit cell and the row above it
        const hundredsDigit = this.container.querySelector('[data-row="2"][data-col="1"]');
        const splitRow = this.container.querySelector('[data-row="1"][data-col="1"]');
        
        if (!hundredsDigit || !splitRow) return;

        // Add strike-through line on the "5"
        const strikeThrough = document.createElement('div');
        strikeThrough.className = 'strike-through-line';
        strikeThrough.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 90%;
            height: 4px;
            background: red;
            transform: translate(-50%, -50%) rotate(45deg);
            z-index: 15;
            pointer-events: none;
        `;
        hundredsDigit.appendChild(strikeThrough);

        // Add text in the row above - "4+1" initially, "4" after borrowing
        splitRow.textContent = afterBorrowing ? '4' : '4+1';
        splitRow.style.cssText += `
            color: #FFD700;
            font-size: 60px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
    }

    // Update the tens digit from "0" to "10"
    updateTensDigitTo10() {
        if (!this.container) return;

        const tensDigit = this.container.querySelector('[data-row="2"][data-col="2"]');
        if (tensDigit) {
            tensDigit.textContent = '10';
            tensDigit.style.color = '#FF69B4'; // Proper tens color (pink)
        }
    }

    // Update the units digit from "3" to "13"
    updateUnitsDigitTo13() {
        if (!this.container) return;

        const unitsDigit = this.container.querySelector('[data-row="2"][data-col="3"]');
        if (unitsDigit) {
            unitsDigit.textContent = '13';
            unitsDigit.style.color = '#87CEEB'; // Proper units color (light blue)
        }
    }

    // Update units column overlay to white outline
    updateUnitsColumnOverlayToWhite() {
        const unitsColumnOverlay = this.container.querySelector('.units-column-highlight-rect');
        if (unitsColumnOverlay) {
            unitsColumnOverlay.style.border = '3px solid white';
            unitsColumnOverlay.style.outline = 'none';
            unitsColumnOverlay.style.outlineOffset = '0';
            unitsColumnOverlay.style.boxShadow = 'none';
        }
    }

    // Populate answer in the 5th row units place
    populateUnitsAnswer(answer) {
        if (!this.container) return;

        const answerCell = this.container.querySelector('[data-row="5"][data-col="3"]');
        if (answerCell) {
            answerCell.textContent = answer;
            answerCell.style.color = '#87CEEB'; // Proper units color (light blue)
            answerCell.style.fontSize = '60px'; // Same as problem digits
            answerCell.style.fontWeight = 'bold';
        } else {
        }
    }

    // Populate answer in the 5th row tens place
    populateTensAnswer(answer) {
        if (!this.container) return;

        const answerCell = this.container.querySelector('[data-row="5"][data-col="2"]');
        if (answerCell) {
            answerCell.textContent = answer;
            answerCell.style.color = '#FF69B4'; // Proper tens color (pink)
            answerCell.style.fontSize = '60px'; // Same as problem digits
            answerCell.style.fontWeight = 'bold';
        } else {
        }
    }

    // Populate answer in the 5th row hundreds place
    populateHundredsAnswer(answer) {
        if (!this.container) return;

        const answerCell = this.container.querySelector('[data-row="5"][data-col="1"]');
        if (answerCell) {
            answerCell.textContent = answer;
            answerCell.style.color = '#FFD700'; // Hundreds color
            answerCell.style.fontSize = '60px'; // Same as problem digits
            answerCell.style.fontWeight = 'bold';
        } else {
        }
    }

    // Show "9+1" split display above the tens "10"
    showTensSplit() {
        if (!this.container) return;

        // Find the tens digit cell and the row above it (like hundreds split)
        const tensDigit = this.container.querySelector('[data-row="2"][data-col="2"]');
        const splitRow = this.container.querySelector('[data-row="1"][data-col="2"]');
        
        if (!tensDigit || !splitRow) return;

        // Add strike-through line on the "10"
        const strikeThrough = document.createElement('div');
        strikeThrough.className = 'tens-strike-through-line';
        strikeThrough.style.cssText = `
            position: absolute;
            top: 50%;
            left: 5%;
            width: 90%;
            height: 4px;
            background: red;
            transform: translateY(-50%) rotate(45deg);
            z-index: 15;
            pointer-events: none;
        `;
        tensDigit.appendChild(strikeThrough);

        // Add "9+1" text in the row above (same as hundreds split)
        splitRow.textContent = '9+1';
        splitRow.style.cssText += `
            color: #FF69B4;
            font-size: 60px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
    }

    // Show arrow indicating borrowing from hundreds to tens
    showBorrowArrow() {
        if (!this.container) return;

        // Find the hundreds and tens digit cells
        const hundredsDigit = this.container.querySelector('[data-row="2"][data-col="1"]');
        const tensDigit = this.container.querySelector('[data-row="2"][data-col="2"]');
        
        if (!hundredsDigit || !tensDigit) return;

        // Create arrow container
        const arrowContainer = document.createElement('div');
        arrowContainer.className = 'borrow-arrow-container';
        arrowContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            z-index: 20;
        `;

        // Create curved arrow from hundreds to tens
        const arrow = document.createElement('div');
        arrow.className = 'borrow-arrow';
        arrow.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 80px;
            height: 40px;
            transform: translate(-50%, -80%);
            border: 3px solid #FFD700;
            border-bottom: none;
            border-radius: 40px 40px 0 0;
            z-index: 21;
        `;

        // Create arrowhead pointing to tens place
        const arrowHead = document.createElement('div');
        arrowHead.className = 'arrow-head';
        arrowHead.style.cssText = `
            position: absolute;
            right: -8px;
            bottom: -8px;
            width: 0;
            height: 0;
            border-left: 10px solid #FFD700;
            border-top: 8px solid transparent;
            border-bottom: 8px solid transparent;
            z-index: 22;
        `;

        // Add "1" label on the arrow
        const arrowLabel = document.createElement('div');
        arrowLabel.className = 'arrow-label';
        arrowLabel.style.cssText = `
            position: absolute;
            top: -30px;
            left: 50%;
            transform: translateX(-50%);
            color: #FFD700;
            font-size: 24px;
            font-weight: bold;
            z-index: 23;
        `;
        arrowLabel.textContent = '1';

        // Assemble arrow
        arrow.appendChild(arrowHead);
        arrow.appendChild(arrowLabel);
        arrowContainer.appendChild(arrow);

        // Add to the grid
        const grid = this.container.querySelector('.place-value-grid');
        if (grid) {
            grid.appendChild(arrowContainer);
        }
    }

    // Update overlay grid border to white and red dotted pattern when minus button is clicked
    updateOverlayGridBorder() {
        const unitsColumnOverlay = this.container.querySelector('.units-column-highlight-rect');
        if (unitsColumnOverlay) {
            // Check if border is already updated to avoid reloading
            if (unitsColumnOverlay.dataset.borderUpdated === 'true') {
                return; // Already updated, skip
            }
            
            // Create white and red dotted border pattern
            unitsColumnOverlay.style.border = '3px dotted #e74c3c'; // Red dotted border
            unitsColumnOverlay.style.outline = '3px dotted white'; // White dotted outline
            unitsColumnOverlay.style.outlineOffset = '3px'; // Space between borders
            unitsColumnOverlay.style.boxShadow = '0 0 10px rgba(231, 76, 60, 0.5)'; // Red glow
            
            // Mark as updated to prevent reloading
            unitsColumnOverlay.dataset.borderUpdated = 'true';
        }
    }

    // Add units column highlight (rounded rectangle around entire units column)
    addUnitsColumnHighlight() {
        
        if (!this.container) {
            return;
        }

        // Find the units column container - look for the grid container that holds the entire column
        let unitsColumnContainer = this.container.querySelector('.units-column') || 
                                 this.container.querySelector('[data-column="units"]') ||
                                 this.container.querySelector('.grid-column-units');
        
        if (!unitsColumnContainer) {
            // If no specific container, create a wrapper around the units column
            
            // Find all units-related elements
            const unitsElements = this.container.querySelectorAll('[data-place-value="units"], .u-label');
            if (unitsElements.length > 0) {
                // Create a container that encompasses all units elements
                unitsColumnContainer = document.createElement('div');
                unitsColumnContainer.className = 'units-column-wrapper';
                unitsColumnContainer.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    pointer-events: none;
                    z-index: 1;
                `;
                
                // Find the grid container to add the wrapper
                const gridContainer = this.container.querySelector('.grid-container') || this.container;
                gridContainer.appendChild(unitsColumnContainer);
                
            }
        }
        
        if (!unitsColumnContainer) {
            return;
        }
        

        // Create the white rounded rectangle highlight
        const unitsHighlight = document.createElement('div');
        unitsHighlight.className = 'units-column-highlight';
        unitsHighlight.style.cssText = `
            position: absolute;
            top: -40px;
            left: -40px;
            right: -40px;
            bottom: -40px;
            border: 4px solid white;
            border-radius: 40px;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.6);
            background: rgba(255, 255, 255, 0.05);
        `;

        // Add the highlight to the units column container
        unitsColumnContainer.appendChild(unitsHighlight);
        
    }

    // Remove any previously added units overlay/wrapper/highlight
    removeUnitsColumnOverlay() {
        if (!this.container) return;

        const grid = this.container.querySelector('.place-value-grid');
        if (grid) {
            const overlays = grid.querySelectorAll('#units-column-overlay, .units-column-highlight, .units-column-wrapper');
            overlays.forEach(node => node.remove());
        }

        // Also remove the overlay grid from the container
        const overlayGrid = this.container.querySelector('.units-overlay-grid');
        if (overlayGrid) {
            overlayGrid.remove();
        }

        // Remove minus button container (now positioned at container level)
        const minusButtonContainer = this.container.querySelector('.minus-button-container');
        if (minusButtonContainer) {
            minusButtonContainer.remove();
        }

        // Remove tens digit highlight
        const tensHighlight = this.container.querySelector('.tens-digit-highlight');
        if (tensHighlight) {
            tensHighlight.remove();
        }

        // Remove hundreds digit highlight
        const hundredsHighlight = this.container.querySelector('.hundreds-digit-highlight');
        if (hundredsHighlight) {
            hundredsHighlight.remove();
        }

        // Remove strike-through line
        const strikeThrough = this.container.querySelector('.strike-through-line');
        if (strikeThrough) {
            strikeThrough.remove();
        }

        // Remove borrow arrow
        const borrowArrow = this.container.querySelector('.borrow-arrow-container');
        if (borrowArrow) {
            borrowArrow.remove();
        }

        // Clear tens split text from main grid
        const tensSplitCell = this.container.querySelector('[data-row="1"][data-col="2"]');
        if (tensSplitCell && (tensSplitCell.textContent === '9+1' || tensSplitCell.textContent === '9')) {
            tensSplitCell.textContent = '';
            tensSplitCell.style.cssText = ''; // Reset any applied styles
        }

        const tensStrikeThrough = this.container.querySelector('.tens-strike-through-line');
        if (tensStrikeThrough) {
            tensStrikeThrough.remove();
        }

        // Reset tens digit back to "0" and original color only if it was changed
        const tensDigit = this.container.querySelector('[data-row="2"][data-col="2"]');
        if (tensDigit && (tensDigit.textContent === '10' || tensDigit.textContent === '9')) {
            tensDigit.textContent = '0';
            tensDigit.style.color = ''; // Remove inline style to use CSS default
        }

        // Reset units digit back to "3" and original color only if it was changed to "13"
        const unitsDigit = this.container.querySelector('[data-row="2"][data-col="3"]');
        if (unitsDigit && unitsDigit.textContent === '13') {
            unitsDigit.textContent = '3';
            unitsDigit.style.color = ''; // Remove inline style to use CSS default
        }
    }

    // Remove all overlay grids and buttons for final step
    removeAllOverlays() {
        if (!this.container) return;

        // Remove all overlay grids
        const overlayGrids = this.container.querySelectorAll('.overlay-grid, .units-overlay-grid, .tens-overlay-grid, .hundreds-overlay-grid');
        overlayGrids.forEach(grid => grid.remove());

        // Remove all minus button containers
        const minusButtons = this.container.querySelectorAll('.minus-button-container, .tens-minus-button-container, .hundreds-minus-button-container');
        minusButtons.forEach(button => button.remove());

        // Remove all digit highlights
        const highlights = this.container.querySelectorAll('.tens-digit-highlight, .hundreds-digit-highlight');
        highlights.forEach(highlight => highlight.remove());

    }

    // Ensure the grid container is positioned relatively for absolute overlays
    ensureGridPositioning() {
        const grid = this.container.querySelector('.place-value-grid');
        if (grid && window.getComputedStyle(grid).position === 'static') {
            grid.style.position = 'relative';
        }
        return grid;
    }

    // Add units column overlay - create exact copy of place-value-grid with single units column highlight
    addUnitsColumnOverlayGrid() {
        
        if (!this.container) return;

        // Remove any existing overlay
        const existingOverlay = this.container.querySelector('.units-overlay-grid');
        if (existingOverlay) {
            existingOverlay.remove();
        }

        // Get the original grid to copy its exact properties
        const originalGrid = this.container.querySelector('.place-value-grid');
        if (!originalGrid) return;

        // Create the grid overlay container with EXACT same properties including border
        const gridOverlay = document.createElement('div');
        gridOverlay.className = 'units-overlay-grid';
        gridOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-columns: 60px repeat(3, 1fr);
            grid-template-rows: 1fr 1fr 1fr 1fr 0.3fr 1fr;
            gap: 11px;
            padding: 20px;
            box-sizing: border-box;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            pointer-events: none;
            z-index: 100;
        `;

        // Create a single continuous rectangle covering the entire units column
        // Instead of individual cell highlights, create one overlay that spans the full column
        const unitsColumnOverlay = document.createElement('div');
        unitsColumnOverlay.className = 'units-column-highlight-rect';
        unitsColumnOverlay.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            bottom: 20px;
            width: calc((100% - 60px - 40px - 33px) / 3);
                    background: transparent;
            border: 3px solid white;
            border-radius: 12px;
            pointer-events: none;
            z-index: 101;
        `;

        gridOverlay.appendChild(unitsColumnOverlay);

        // Add the grid overlay to the container
        this.container.appendChild(gridOverlay);
        
    }

    addTensColumnOverlayGrid() {
        
        if (!this.container) return;

        // Remove any existing overlay
        const existingOverlay = this.container.querySelector('.tens-overlay-grid');
        if (existingOverlay) {
            existingOverlay.remove();
        }

        // Get the original grid to copy its exact properties
        const originalGrid = this.container.querySelector('.place-value-grid');
        if (!originalGrid) return;

        // Create the grid overlay container with EXACT same properties including border
        const gridOverlay = document.createElement('div');
        gridOverlay.className = 'tens-overlay-grid';
        gridOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-columns: 60px repeat(3, 1fr);
            grid-template-rows: 1fr 1fr 1fr 1fr 0.3fr 1fr;
            gap: 11px;
            padding: 20px;
            box-sizing: border-box;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            pointer-events: none;
            z-index: 100;
        `;

        // Create a single continuous rectangle covering the entire tens column
        // Position it over the second column (T column)
        const tensColumnOverlay = document.createElement('div');
        tensColumnOverlay.className = 'tens-column-highlight-rect';
        tensColumnOverlay.style.cssText = `
            position: absolute;
            top: 20px;
            right: calc(20px + (100% - 60px - 40px - 33px) / 3 + 11px);
            bottom: 20px;
            width: calc((100% - 60px - 40px - 33px) / 3);
            background: transparent;
            border: 3px solid white;
            border-radius: 12px;
            pointer-events: none;
            z-index: 101;
        `;

        gridOverlay.appendChild(tensColumnOverlay);

        // Add the grid overlay to the container
        this.container.appendChild(gridOverlay);
        
    }

    addHundredsColumnOverlayGrid() {
        
        if (!this.container) return;

        // Remove any existing overlay
        const existingOverlay = this.container.querySelector('.hundreds-overlay-grid');
        if (existingOverlay) {
            existingOverlay.remove();
        }

        // Get the original grid to copy its exact properties
        const originalGrid = this.container.querySelector('.place-value-grid');
        if (!originalGrid) return;

        // Create the grid overlay container with EXACT same properties including border
        const gridOverlay = document.createElement('div');
        gridOverlay.className = 'hundreds-overlay-grid';
        gridOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-columns: 60px repeat(3, 1fr);
            grid-template-rows: 1fr 1fr 1fr 1fr 0.3fr 1fr;
            gap: 11px;
            padding: 20px;
            box-sizing: border-box;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            pointer-events: none;
            z-index: 100;
        `;

        // Create a single continuous rectangle covering the entire hundreds column
        // Position it over the first column (H column)
        const hundredsColumnOverlay = document.createElement('div');
        hundredsColumnOverlay.className = 'hundreds-column-highlight-rect';
        hundredsColumnOverlay.style.cssText = `
            position: absolute;
            top: 20px;
            right: calc(20px + 2 * ((100% - 60px - 40px - 33px) / 3 + 11px));
            bottom: 20px;
            width: calc((100% - 60px - 40px - 33px) / 3);
            background: transparent;
            border: 3px solid white;
            border-radius: 12px;
            pointer-events: none;
            z-index: 101;
        `;

        gridOverlay.appendChild(hundredsColumnOverlay);

        // Add the grid overlay to the container
        this.container.appendChild(gridOverlay);
        
    }

    // Persistent overlay that computes the exact rectangle covering the entire Units column
    addUnitsColumnOverlayPersistent() {
        const grid = this.ensureGridPositioning();
        if (!grid) return;

        // Collect all cells in Units column via data-col="3" (zero-based col index used when creating cells)
        // Prefer semantic selection by place-value and label to avoid mismatched columns
        const unitsCells = Array.from(this.container.querySelectorAll('[data-place-value="units"], .u-label'));
        if (unitsCells.length === 0) return;

        // Compute bounding box relative to the grid
        const gridRect = grid.getBoundingClientRect();
        let top = Infinity;
        let bottom = -Infinity;
        let left = Infinity;
        let right = -Infinity;

        unitsCells.forEach(cell => {
            const rect = cell.getBoundingClientRect();
            top = Math.min(top, rect.top);
            bottom = Math.max(bottom, rect.bottom);
            left = Math.min(left, rect.left);
            right = Math.max(right, rect.right);
        });

        const overlay = document.createElement('div');
        overlay.id = 'units-column-overlay';
        overlay.style.position = 'absolute';
        overlay.style.pointerEvents = 'none';
        overlay.style.zIndex = '1000';
        overlay.style.border = '4px solid white';
        overlay.style.borderRadius = '28px';
        overlay.style.boxShadow = '0 0 16px rgba(255,255,255,0.6)';

        // Convert viewport coords to grid-local coords
        overlay.style.left = `${left - gridRect.left - 8}px`;
        overlay.style.top = `${top - gridRect.top - 8}px`;
        overlay.style.width = `${right - left + 16}px`;
        overlay.style.height = `${bottom - top + 16}px`;

        grid.appendChild(overlay);
    }

    // Toggle specific rows visibility
    toggleRows(visibleRows) {
        if (!this.container) {
            return;
        }

        // Hide all rows first
        for (let i = 0; i < 6; i++) {
            const rowCells = this.container.querySelectorAll(`[data-row="${i}"]`);
            rowCells.forEach(cell => {
                cell.style.display = 'none';
            });
        }

        // Show only specified rows
        visibleRows.forEach(rowIndex => {
            const rowCells = this.container.querySelectorAll(`[data-row="${rowIndex}"]`);
            rowCells.forEach(cell => {
                cell.style.display = 'flex';
            });
        });
    }

    // Toggle HTU labels visibility
    toggleHTULabels(show) {
        if (!this.container) {
            return;
        }

        this.showHTULabels = show;

        // Remove existing HTU labels if hiding
        if (!show) {
            const hLabel = this.container.querySelector('.h-label');
            const tLabel = this.container.querySelector('.t-label');
            const uLabel = this.container.querySelector('.u-label');

            if (hLabel) hLabel.remove();
            if (tLabel) tLabel.remove();
            if (uLabel) uLabel.remove();
        }

        // Re-render to show/hide HTU labels
        this.render();


    }
}

// MCQPanel class has been moved to js/components/MCQPanel.js

// DialogueBox and CharacterImage classes have been moved to js/components/Character.js

// CTAButton class has been moved to js/components/CTAButton.js

// Navigation Component
class Navigation {
    constructor() {
        this.container = null;
        this.nextButton = null;
        this.isActive = false;
        this.onNextClick = null;
    }

    create(onNextClick) {
        this.onNextClick = onNextClick;
        
        // Create navigation container
        this.container = document.createElement('div');
        this.container.className = 'navigation-container';
        this.container.style.cssText = `
            position: relative;
            margin-left: auto;
            z-index: 1000;
        `;

        // Create Next button
        this.nextButton = document.createElement('button');
        this.nextButton.className = 'cta-button';
        this.nextButton.textContent = window.getTranslatedText ? window.getTranslatedText('nextButton') : 'Next';
        this.nextButton.style.cssText = `
            min-width: 200px;
            width: auto;
            height: 80px;
            background: #FFA500;
            border: 3px solid #FFD700;
            border-radius: 20px;
            color: white;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            padding: 0 20px;
            white-space: nowrap;
        `;

        // Add click handler
        this.nextButton.addEventListener('click', () => {
            if (this.isActive && this.onNextClick) {
                
                // Play click sound
                if (window.globalAudioManager) {
                    window.globalAudioManager.playClick();
                } else {
                }
                
                this.onNextClick();
            }
        });

        // Add hover effects
        this.nextButton.addEventListener('mouseenter', () => {
            if (this.isActive) {
                this.nextButton.style.background = '#FF8C00';
                this.nextButton.style.transform = 'translateY(-4px) scale(1.05)';
            }
        });

        this.nextButton.addEventListener('mouseleave', () => {
            if (this.isActive) {
                this.nextButton.style.background = '#FFA500';
                this.nextButton.style.transform = 'translateY(-2px) scale(1)';
            }
        });

        // Append button to container
        this.container.appendChild(this.nextButton);
        
        // Adjust button width to fit the initial text
        this.adjustButtonWidth();

        return this.container;
    }

    setActive(active) {
        this.isActive = active;
        
        if (active) {
            this.nextButton.disabled = false;
            this.nextButton.style.background = '#FFA500';
            this.nextButton.style.cursor = 'pointer';
            this.nextButton.style.opacity = '1';
            // Add blinking border animation
            this.nextButton.style.animation = 'blinkBorder 2s ease-in-out infinite';
        } else {
            this.nextButton.disabled = true;
            this.nextButton.style.background = '#666666';
            this.nextButton.style.cursor = 'not-allowed';
            this.nextButton.style.opacity = '0.6';
            // Remove animation
            this.nextButton.style.animation = 'none';
        }
    }

    // Update button text (for final step)
    setButtonText(text) {
        if (this.nextButton) {
            this.nextButton.textContent = text;
            
            // Adjust button width to fit the new text
            this.adjustButtonWidth();
        }
    }

    // Adjust button width to fit the text content
    adjustButtonWidth() {
        if (this.nextButton) {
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
            tempSpan.textContent = this.nextButton.textContent;
            document.body.appendChild(tempSpan);
            
            // Get the text width and add padding
            const textWidth = tempSpan.offsetWidth;
            const totalWidth = Math.max(200, textWidth + 40); // 200px minimum + 20px padding on each side
            
            // Update button width
            this.nextButton.style.width = `${totalWidth}px`;
            
            // Clean up
            document.body.removeChild(tempSpan);
            
        }
    }

    updateText(text) {
        if (this.nextButton) {
            this.nextButton.textContent = text;
        }
    }

    destroy() {
        if (this.container && this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        this.container = null;
        this.nextButton = null;
    }
}

// Minimal fallback - just placeholder for when modular components can't be loaded
class FallbackMCQPanel {
    constructor(container) { 
        this.container = container; 
        this.container.innerHTML = '<div style="color: white; text-align: center; padding: 20px;">Loading MCQ...</div>';
    }
    setQuestion() {}
    showFeedback() {}
    reset() {}
    update() {}
    render() {}
    getCurrentQuestion() { return null; }
    getSelectedAnswer() { return null; }
    isQuestionAnswered() { return false; }
}

class FallbackCTAButton {
    constructor(container, text, onClick) {
        this.container = container;
        this.button = document.createElement('button');
        this.button.textContent = text;
        this.button.onclick = onClick;
        container.appendChild(this.button);
    }
    setText(text) { this.button.textContent = text; }
    setEnabled(enabled) { this.button.disabled = !enabled; }
}

class FallbackDialogueBox {
    constructor(container, message) {
        this.container = container;
        this.element = document.createElement('div');
        this.element.textContent = message;
        container.appendChild(this.element);
    }
    updateMessage(message) { this.element.textContent = message; }
    animate() {}
}

class FallbackCharacterImage {
    constructor(container, src) {
        this.container = container;
        this.img = document.createElement('img');
        this.img.src = src;
        container.appendChild(this.img);
    }
    changeSrc(src) { this.img.src = src; }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PlaceValueBoard,
        Navigation,
        MCQPanel: FallbackMCQPanel,
        CTAButton: FallbackCTAButton,
        DialogueBox: FallbackDialogueBox,
        CharacterImage: FallbackCharacterImage
    };
} else {
    window.PlaceValueBoard = PlaceValueBoard;
    window.Navigation = Navigation;
    // Provide fallbacks only if modular components aren't available
    if (!window.MCQPanel) window.MCQPanel = FallbackMCQPanel;
    if (!window.CTAButton) window.CTAButton = FallbackCTAButton;
    if (!window.DialogueBox) window.DialogueBox = FallbackDialogueBox;
    if (!window.CharacterImage) window.CharacterImage = FallbackCharacterImage;
}