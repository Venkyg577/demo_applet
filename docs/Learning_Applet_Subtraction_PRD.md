Short Stacking Method (Subtraction L3) — Final Project MD

This file consolidates our final decisions, layout contracts, PRD/FRD essentials, and sample code you can hand to an AI/codegen tool to scaffold the React applet.

Note on uploads: your PDF and reference image were used to align the layout and flow. Automated text extraction on the image can fail due to size/dimensions and layered content; these documents can only be used in code execution.

1) Final Discussion Points (Decisions & Rationale)

Single, reusable 16:9 stage with strict proportions. Header is 12.5% height; Content is 87.5% split into 25% Left Panel (Instruction + Character) and 75% Right Panel (Board + Interactions).

Right Panel has a stable internal grid: Top/Middle/Bottom = 10%/80%/10%. Middle splits 50/50 into Board (left) and Interaction Panel (right). This exact scaffold serves every storyboard screen (info, tap, MCQ, compute, final).

Visual tokens and responsive scaling. All sizes derive from a global scale var: scale = min(vw/1920, vh/1080). Colors and type sizes are CSS variables for theme consistency.

Script-driven lesson engine. The entire lesson is a JSON script. Scenes don’t contain logic; they render based on script instructions and props. This makes the applet dynamic and future-proof for new problems and practice modes.

Declarative “effectsOnSuccess.” Borrow steps and computations update working state via simple SET_WORKING/SET_RESULT effects, keeping logic pure and testable.

Translation-first, but minimal controls for v1. All strings use translation keys. For now, language selection can be done by changing , while keeping code ready for later toggles.

Accessibility & input. Touch/mouse/keyboard/remote supported. Large tap targets, clear focus rings, and idempotent actions. Reduced-motion respected.

Offline-only. All assets local; no network calls or online fonts.

2) Layout Contract (Exact Proportions)

Header: 12.5% height; background #2A4E80; centered title (36px at 1920×1080, scaled).

Content: 87.5% height.

Left Panel: 25% width; background #285A96; lower 50% contains a white DialogueBox (78% width, ~160px base height) and a bottom-aligned Character image (~60% of the block height).

Right Panel: 75% width; background #122032; internal rows: 10%/80%/10%.

MiddleRow: LeftHalf (Board) and RightHalf (Interaction Panel) split 50/50.

Board specifics: H/T/U labels in token colors (H #FFD700, T #FF6464, U #64B4FF), monospaced/tabular digits, top and bottom numbers aligned, subtraction bar under stack, result row appears progressively.

Interaction Panel specifics: Question text (22px base), MCQ options 170×46px base with 16px gaps (transparent with white border, selected green #46A06E), feedback text below (16px base).

Bottom CTA: Next/Try New right-aligned; 140×52px base; orange #FFA500.

3) PRD (Condensed)

Goal: Teach 3-digit subtraction using short stacking with borrow-through-zero (e.g., 503 − 289 → 214).

Users: Ages 7–10.

Outcomes: Right-to-left subtraction; regrouping/borrowing; borrowing through zero; compute each place correctly.

Success criteria: Flow is complete and correct; animations smooth; offline; accessible; responsive 16:9; no console errors.

Non-goals: Network TTS, analytics, dashboards, free-text input (for now).

4) FRD (Condensed)

Components: AppShell, SceneManager, PlaceValueBoard, MCQPanel, TapPromptPanel, FeedbackToast, CTAButton, Header, DialogueBox, CharacterImage, BorrowArrow, SplitBadge.

Engine: Reducer-driven FSM with a JSON lesson script. Actions: ANSWER, TAP, NEXT, SET_LANG, RESTART.

Data: Problem { top, bottom, base }, Working { H/T/U value + optional split }, Result { H/T/U }.

Effects: SET_WORKING (e.g., H.value=4, H.split="4+1", T.value=10; then T.value=9, U.value=13), SET_RESULT with compute directives.

Translations: All strings externalized (EN/ID/FIL). In this phase, language chosen via .

Accessibility: Keyboard/remote navigation, ARIA roles, focus management, reduced-motion support.

5) Lesson Script JSON (Full, Step-by-Step)

Use this as the canonical script to drive the entire applet. It matches the storyboard sequence and is ready for the reducer pattern below.

{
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
}

6) Sample Code (Scaffold-Level)

These examples reflect the agreed layout and engine. They are intentionally concise and suitable for codegen expansion.

6.1 Stage, Regions, and Tokens (CSS)
:root{
  --header-bg:#2A4E80; --left-bg:#285A96; --right-bg:#122032;
  --dialogue-bg:#fff; --green:#46A06E; --next-bg:#FFA500;
  --h:#FFD700; --t:#FF6464; --u:#64B4FF;
}

.stage{display:grid;place-items:center;width:100vw;height:100vh;background:#0c1522}
.stage-inner{
  width:calc(min(100vw, 100vh*(16/9)));
  height:calc(min(100vh, 100vw*(9/16)));
  overflow:hidden; background:var(--right-bg);
  --scale: min(calc(100vw/1920), calc(100vh/1080));
  --title: calc(36px*var(--scale));
  --q: calc(22px*var(--scale));
  --body: calc(20px*var(--scale));
  --small: calc(16px*var(--scale));
}

.app{display:grid;grid-template-rows:12.5% 87.5%;width:100%;height:100%}
.header{background:var(--header-bg);color:#fff;display:grid;place-items:center;
  font-size:var(--title);font-weight:700}
.content{display:grid;grid-template-columns:25% 75%;height:100%}

.left{background:var(--left-bg);display:grid;grid-template-rows:50% 50%}
.functional{position:relative;display:grid;place-items:center}
.dialogue{
  width:78%;height:calc(160px*var(--scale));background:var(--dialogue-bg);
  border-radius:calc(12px*var(--scale));box-shadow:0 8px 24px rgba(0,0,0,.2);
  display:grid;place-items:center;text-align:center;color:#000;font-size:var(--body);
  padding:0 calc(16px*var(--scale))
}
.character{position:absolute;bottom:calc(8px*var(--scale));height:60%;object-fit:contain}

.right{display:grid;grid-template-rows:10% 80% 10%;padding:calc(16px*var(--scale))}
.middlerow{display:grid;grid-template-columns:50% 50%}

.problem{display:grid;place-items:center;color:#fff;font-variant-numeric:tabular-nums}
.pv-labels{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(24px*var(--scale));
  font-size:calc(44px*var(--scale));font-weight:700}
.pv-digits{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(24px*var(--scale));
  font-size:calc(56px*var(--scale));font-weight:600}
.bar{width:100%;height:2px;background:#fff;margin-top:calc(12px*var(--scale))}

.panel{color:#fff;display:grid;grid-template-rows:auto auto 1fr;align-content:start;
  padding:calc(16px*var(--scale))}
.question{font-size:var(--q);font-weight:700;margin-bottom:calc(16px*var(--scale))}
.options{display:grid;gap:calc(16px*var(--scale))}
.option{border:2px solid #fff;border-radius:calc(12px*var(--scale));background:transparent;color:#fff;
  font-size:var(--body);height:calc(46px*var(--scale));min-width:calc(170px*var(--scale))}
.option.selected{background:var(--green);border-color:var(--green)}
.feedback{margin-top:calc(12px*var(--scale));font-size:var(--small);opacity:.95}

.bottomrow{display:grid;align-items:end;justify-content:end}
.next{background:var(--next-bg);color:#fff;font-weight:700;font-size:var(--body);
  border:none;border-radius:calc(12px*var(--scale));width:calc(140px*var(--scale));
  height:calc(52px*var(--scale));margin-right:calc(24px*var(--scale));
  margin-bottom:calc(12px*var(--scale))}

6.2 Screen Scaffold (JSX)
function ScreenMock() {
  return (
    <div className="stage">
      <div className="stage-inner">
        <div className="app">
          <div className="header">Short Stacking Method</div>

          <div className="content">
            <div className="left">
              <div /> {/* upper half empty */}
              <div className="functional">
                <div className="dialogue">
                  We always start subtracting from <strong>right to left</strong>.
                </div>
                <img className="character" alt="" src="character.png" />
              </div>
            </div>

            <div className="right">
              <div />
              <div className="middlerow">
                <div className="problem">
                  <div className="pv-labels">
                    <div style={{color:'var(--h)'}}>H</div>
                    <div style={{color:'var(--t)'}}>T</div>
                    <div style={{color:'var(--u)'}}>U</div>
                  </div>
                  <div className="pv-digits">
                    <div>5</div><div>0</div><div>3</div>
                    <div>-</div><div>2</div><div>8</div><div>9</div>
                  </div>
                  <div className="bar" />
                </div>

                <div className="panel">
                  <div className="question">Which place do we subtract first?</div>
                  <div className="options">
                    <button className="option">Hundreds</button>
                    <button className="option">Tens</button>
                    <button className="option selected">Units</button>
                  </div>
                  <div className="feedback">You are right – we go from right to left!</div>
                </div>
              </div>
              <div className="bottomrow">
                <button className="next">Next</button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

6.3 Reducer Skeleton (JS)
function lessonReducer(state, action) {
  switch (action.type) {
    case 'ANSWER': {
      if (isCorrect(state.step, action.index)) {
        const s1 = applyEffects(state, state.step.effectsOnSuccess);
        return advance(s1);
      }
      return withFeedback(state, { type: 'error', messageKey: wrongKey(state.step, action.index) });
    }
    case 'TAP': {
      if (isValidTarget(state.step, action.targetId)) {
        const s1 = applyEffects(state, state.step.effectsOnSuccess);
        return enableNext(s1);
      }
      return withFeedback(state, { type: 'error', messageKey: 'tapCorrectTarget' });
    }
    case 'NEXT':
      return state.canAdvance ? advance(state) : state;
    case 'SET_LANG':
      return { ...state, lang: action.lang };
    case 'RESTART':
      return initLesson(problemGenerator(action.preset));
    default:
      return state;
  }
}

6.4 Minimal Engine Helpers (JS)
function applyEffects(state, effects = []) {
  let next = { ...state, working: { ...state.working }, result: { ...state.result } };
  for (const eff of effects) {
    if (eff.type === 'SET_WORKING') {
      setByPath(next, `working.${eff.path}`, eff.value);
    } else if (eff.type === 'SET_RESULT') {
      if (eff.compute === 'U') next.result.U = next.working.U?.value - state.problem.bottom.U;
      if (eff.compute === 'T') next.result.T = next.working.T?.value - state.problem.bottom.T;
      if (eff.compute === 'H') next.result.H = next.working.H?.value - state.problem.bottom.H;
    }
  }
  return next;
}

function setByPath(obj, path, value) {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]] = cur[parts[i]] ?? {};
  cur[parts.at(-1)] = value;
}

6.5 Translation Keys (EN snippet)
{
  "title": "Short Stacking Method",
  "introWelcome": "We have a subtraction challenge! Let’s solve it!",
  "rtolHint": "We always start subtracting from right to left.",
  "whichPlaceFirst": "Which place do we subtract first?",
  "hundreds": "Hundreds",
  "tens": "Tens",
  "units": "Units",
  "rtolAffirm": "You are right – we go from right to left!",
  "tapMinusUnits": "Tap on the minus sign to subtract the numbers in the units place!",
  "cantTake9From3": "We can’t take 9 away from 3. What should we do next?",
  "writeZeroMoveOn": "Write zero and move on",
  "borrowFromTens": "Borrow from the tens place",
  "swapDigits": "Swap 3 and 9",
  "wrongZero3minus9": "No, that’s not right, 3 − 9 is not 0! Try again.",
  "wrongSwapDigits": "No, if we swap, the original numbers will change. Try again.",
  "tensIsZero": "We have 0 in the tens place. Which place do we borrow from now?",
  "cantBorrowFromZero": "No, tens digit is 0, we can’t borrow! Try again.",
  "borrowForUnitsNotFromUnits": "No, we borrow for the units place, not from the units place.",
  "tapTensToBorrow": "Tap on the digit at the tens place to borrow!",
  "tapHundredsToBorrow": "Tap on the digit at the hundreds place to borrow!",
  "splitHundreds": "In order to borrow 1, we need to split 5 as 4 + 1.",
  "tensBecomes": "After borrowing from the hundreds place, the number at tens place becomes:",
  "opt4": "4", "opt10": "10", "opt40": "40",
  "splitTens": "In order to borrow 1, we need to split 10 as 9 + 1.",
  "unitsBecomes": "After borrowing from the tens place, the number at units place becomes:",
  "opt9": "9", "opt13": "13",
  "unitsBecomesAffirm": "Yes, 1 Tens = 10 Units. 3 Units + 10 Units = 13 Units.",
  "tapMinusUnitsNowSubtract": "Tap on the minus sign to subtract!",
  "computeU": "{U_working} − {U_bottom} = ?",
  "computeT": "{T_working} − {T_bottom} = ?",
  "computeH": "{H_working} − {H_bottom} = ?",
  "correctAffirm": "Exactly! You are correct!",
  "incorrectTryAgain": "No, that’s incorrect. Try again.",
  "tapMinusTens": "Let’s now subtract the tens place. Tap the minus sign!",
  "tapMinusHundreds": "Let’s now subtract the hundreds place. Tap the minus sign!",
  "finalCongrats": "Yes! You have completed the subtraction! That’s your final answer!",
  "next": "Next",
  "tryNew": "Try New"
}

7) QA/Acceptance Checklist

Strict 16:9: Header 12.5%; Content 87.5%; Left 25%; Right 75%. No overflow outside stage.

Board alignment: HTU labels and digits line up at all tested 16:9 resolutions; subtraction bar spans the stack.

Flow correctness: Units first; borrow through zero; H→T split 4+1; T→U split 9+1; results 4,1,2.

Interactivity: Wrong answers yield storyboard reasons; Next only enables after success; repeated taps are safe.

Accessibility: Keyboard navigation for MCQ and Next; focus returns to the next actionable control.

Offline: All assets local; no network calls; no console errors.

8) Next Steps

Generate ID and FIL translation skeletons from the EN keys.

Provide prop-level wireframes for PlaceValueBoard (borrow arrows + split badges).

Package the JSON script, CSS tokens, and reducer scaffold into a starter repo.