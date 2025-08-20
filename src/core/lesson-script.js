// ====================================
// LESSON SCRIPT DATA
// Complete lesson script for Subtraction L3 - Short Stacking Method
// ====================================

const LESSON_SCRIPT = {
    "meta": {
        "lessonId": "subtraction-l3-short-stacking",
        "version": "1.0.0",
        "base": 10,
        "problemPreset": "doubleBorrowThroughZero",
        "titleKey": "title",
        "initialProblem": {
            "top": { "H": 5, "T": 0, "U": 3 },
            "bottom": { "H": 2, "T": 8, "U": 9 }
        }
    },

    "steps": [
        {
            "id": "intro-1",
            "type": "info",
            "instructionKey": "introWelcome",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H", "T", "U"] }
            },
            "onSuccess": "intro-2"
        },
        {
            "id": "intro-2",
            "type": "info",
            "instructionKey": "rtolHint",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H", "T", "U"], "activeColumn": "U" }
            },
            "onSuccess": "place-order-mcq"
        },
        {
            "id": "place-order-mcq",
            "type": "mcq",
            "instructionKey": "whichPlaceFirst",
            "mcq": {
                "optionKeys": ["hundreds", "tens", "units"],
                "correctIndex": 2,
                "wrongKeys": ["incorrectTryAgain", "incorrectTryAgain", ""]
            },
            "feedback": { "correctKey": "rtolAffirm" },
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["U"], "activeColumn": "U" }
            },
            "onSuccess": "tap-minus-units-1"
        },
        {
            "id": "tap-minus-units-1",
            "type": "tap",
            "instructionKey": "tapMinusUnits",
            "tapTargetId": "minus-U",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["U"], "activeColumn": "U" }
            },
            "onSuccess": "cant-take-9-from-3"
        },
        {
            "id": "cant-take-9-from-3",
            "type": "mcq",
            "instructionKey": "cantTake9From3",
            "mcq": {
                "optionKeys": ["writeZeroMoveOn", "borrowFromTens", "swapDigits"],
                "correctIndex": 1,
                "wrongKeys": ["wrongZero3minus9", "", "wrongSwapDigits"]
            },
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["U", "T"], "activeColumn": "T" }
            },
            "onSuccess": "tap-borrow-tens"
        },
        {
            "id": "tap-borrow-tens",
            "type": "tap",
            "instructionKey": "tapTensToBorrow",
            "tapTargetId": "digit-T",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["T"], "activeColumn": "T" }
            },
            "onSuccess": "tens-is-zero-mcq"
        },
        {
            "id": "tens-is-zero-mcq",
            "type": "mcq",
            "instructionKey": "tensIsZero",
            "mcq": {
                "optionKeys": ["hundreds", "tens", "units"],
                "correctIndex": 0,
                "wrongKeys": ["", "cantBorrowFromZero", "borrowForUnitsNotFromUnits"]
            },
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H", "T"], "activeColumn": "H" }
            },
            "onSuccess": "tap-borrow-hundreds"
        },
        {
            "id": "tap-borrow-hundreds",
            "type": "tap",
            "instructionKey": "tapHundredsToBorrow",
            "tapTargetId": "digit-H",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H", "T"], "activeColumn": "H" },
                "showBorrowArrow": { "from": "H", "to": "T" }
            },
            "effectsOnSuccess": [
                { "type": "SET_WORKING", "path": "H.value", "value": 4 },
                { "type": "SET_WORKING", "path": "H.split", "value": "4+1" },
                { "type": "SET_WORKING", "path": "T.value", "value": 10 }
            ],
            "onSuccess": "info-split-hundreds"
        },
        {
            "id": "info-split-hundreds",
            "type": "info",
            "instructionKey": "splitHundreds",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H", "T"], "activeColumn": "T" },
                "showSplitBadgeH": true
            },
            "onSuccess": "tens-becomes-mcq"
        },
        {
            "id": "tens-becomes-mcq",
            "type": "mcq",
            "instructionKey": "tensBecomes",
            "mcq": {
                "optionKeys": ["opt4", "opt10", "opt40"],
                "correctIndex": 1,
                "wrongKeys": ["incorrectTryAgain", "", "incorrectTryAgain"]
            },
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["T"], "activeColumn": "T" }
            },
            "onSuccess": "tap-borrow-tens-to-units"
        },
        {
            "id": "tap-borrow-tens-to-units",
            "type": "tap",
            "instructionKey": "tapTensToBorrow",
            "tapTargetId": "digit-T",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["T", "U"], "activeColumn": "T" },
                "showBorrowArrow": { "from": "T", "to": "U" }
            },
            "effectsOnSuccess": [
                { "type": "SET_WORKING", "path": "T.split", "value": "9+1" },
                { "type": "SET_WORKING", "path": "T.value", "value": 9 },
                { "type": "SET_WORKING", "path": "U.value", "value": 13 }
            ],
            "onSuccess": "info-split-tens"
        },
        {
            "id": "info-split-tens",
            "type": "info",
            "instructionKey": "splitTens",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["T", "U"], "activeColumn": "U" },
                "showSplitBadgeT": true
            },
            "onSuccess": "units-becomes-mcq"
        },
        {
            "id": "units-becomes-mcq",
            "type": "mcq",
            "instructionKey": "unitsBecomes",
            "mcq": {
                "optionKeys": ["opt9", "opt10", "opt13"],
                "correctIndex": 2,
                "wrongKeys": ["incorrectTryAgain", "incorrectTryAgain", ""]
            },
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["U"], "activeColumn": "U" }
            },
            "feedback": { "correctKey": "unitsBecomesAffirm" },
            "onSuccess": "tap-minus-units-2"
        },
        {
            "id": "tap-minus-units-2",
            "type": "tap",
            "instructionKey": "tapMinusUnitsNowSubtract",
            "tapTargetId": "minus-U",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["U"], "activeColumn": "U" }
            },
            "onSuccess": "compute-units"
        },
        {
            "id": "compute-units",
            "type": "mcq",
            "instructionKey": "computeU",
            "mcq": {
                "optionKeys": ["opt2", "opt3", "opt4"],
                "correctIndex": 2,
                "wrongKeys": ["incorrectTryAgain", "incorrectTryAgain", ""]
            },
            "effectsOnSuccess": [
                { "type": "SET_RESULT", "path": "U", "compute": "U" }
            ],
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["U"], "activeColumn": "T" },
                "showResultSoFar": true
            },
            "feedback": { "correctKey": "correctAffirm" },
            "onSuccess": "tap-minus-tens"
        },
        {
            "id": "tap-minus-tens",
            "type": "tap",
            "instructionKey": "tapMinusTens",
            "tapTargetId": "minus-T",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["T"], "activeColumn": "T" }
            },
            "onSuccess": "compute-tens"
        },
        {
            "id": "compute-tens",
            "type": "mcq",
            "instructionKey": "computeT",
            "mcq": {
                "optionKeys": ["opt1", "opt2", "opt3"],
                "correctIndex": 0,
                "wrongKeys": ["", "incorrectTryAgain", "incorrectTryAgain"]
            },
            "effectsOnSuccess": [
                { "type": "SET_RESULT", "path": "T", "compute": "T" }
            ],
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["T"], "activeColumn": "H" },
                "showResultSoFar": true
            },
            "feedback": { "correctKey": "correctAffirm" },
            "onSuccess": "tap-minus-hundreds"
        },
        {
            "id": "tap-minus-hundreds",
            "type": "tap",
            "instructionKey": "tapMinusHundreds",
            "tapTargetId": "minus-H",
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H"], "activeColumn": "H" }
            },
            "onSuccess": "compute-hundreds"
        },
        {
            "id": "compute-hundreds",
            "type": "mcq",
            "instructionKey": "computeH",
            "mcq": {
                "optionKeys": ["opt1", "opt2", "opt3"],
                "correctIndex": 1,
                "wrongKeys": ["incorrectTryAgain", "", "incorrectTryAgain"]
            },
            "effectsOnSuccess": [
                { "type": "SET_RESULT", "path": "H", "compute": "H" }
            ],
            "board": {
                "showProblem": true,
                "highlight": { "columns": ["H"] },
                "showResultSoFar": true
            },
            "feedback": { "correctKey": "correctAffirm" },
            "onSuccess": "final"
        },
        {
            "id": "final",
            "type": "info",
            "instructionKey": "finalCongrats",
            "board": {
                "showProblem": true,
                "showWorkingSplits": true,
                "showResultFinal": true,
                "highlight": { "columns": ["H", "T", "U"] }
            },
            "onSuccess": "restart"
        },
        {
            "id": "restart",
            "type": "action",
            "instructionKey": "tryNew",
            "action": "RESTART",
            "actionParams": { "preset": "doubleBorrowThroughZero" },
            "onSuccess": "intro-1"
        }
    ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LESSON_SCRIPT };
} else {
    window.LESSON_SCRIPT = LESSON_SCRIPT;
}
