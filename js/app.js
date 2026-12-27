
/* =========================================
   FIRST EXPERIMENT
========================================= */

const nameInput = document.getElementById("name-input");
const runButton = document.getElementById("run-button");
const result = document.getElementById("result");
const runStatus = document.getElementById("run-status");

function runExperiment() {
    if (!nameInput || !runButton || !result || !runStatus) return;

    const name = nameInput.value.trim();

    if (!name) {
        result.textContent = "Please enter a name first.";
        runStatus.textContent = "INPUT REQUIRED";
        return;
    }

    runButton.disabled = true;
    runStatus.textContent = "RUNNING...";
    result.textContent = "Processing your example...";

    setTimeout(() => {
        const output = `Hello, ${name}`;

        result.replaceChildren();

        const symbol = document.createElement("span");
        symbol.className = "terminal-symbol";
        symbol.textContent = "›";

        result.append(symbol, document.createTextNode(output));

        runStatus.textContent = "COMPLETED";
        runButton.disabled = false;
    }, 450);
}

if (runButton && nameInput) {
    runButton.addEventListener("click", runExperiment);

    nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") runExperiment();
    });
}


/* =========================================
   THE FIVE JOURNEY LESSONS
========================================= */

const lessons = [
    {
        title: "Source code",
        kicker: "THE INSTRUCTIONS",
        intro: "Before a computer can carry out your idea, you need to express that idea as instructions in a programming language.",
        explanationTitle: "The language humans write",
        explanation: "Source code is the text a programmer writes. In this example, you assign a value to a name and ask Python to display a message. The code is readable to people, but the computer still needs software to process it.",
        code: 'name = "Mayo"\\nprint("Hello, " + name)',
        fact: "Source code describes what you want a program to do. It is not the same thing as the machine instructions executed by a CPU.",
        activityTitle: "Can you identify the instruction?",
        activityDescription: "Look at the code and identify the line that requests output.",
        activityType: "source",
        question: "Which line asks Python to display something?",
        options: [
            'name = "Mayo"',
            'print("Hello, " + name)',
            'name',
            '"Hello"'
        ],
        answer: 1,
        explanation: "The print() function sends the value it receives to the program's standard output."
    },
    {
        title: "Interpreter",
        kicker: "THE TRANSLATION PROCESS",
        intro: "Python does not simply hand your written source code directly to the CPU. In CPython, several processing steps happen first.",
        explanationTitle: "From source to bytecode",
        explanation: "CPython processes source code by parsing it into a structured representation, compiling it into bytecode, and executing that bytecode using its evaluation machinery. The interpreter itself is native software running on your computer.",
        code: 'total = 10 + 5\\nprint(total)',
        fact: "Python bytecode is not CPU machine code. It is an instruction format used by the Python virtual machine.",
        activityTitle: "Explore the processing stages",
        activityDescription: "Choose an expression and see how its structure changes when Python processes it.",
        activityType: "interpreter",
        question: "What is Python bytecode?",
        options: [
            "A type of computer screen",
            "The CPU's physical circuitry",
            "An instruction format used by Python's virtual machine",
            "The original source code"
        ],
        answer: 2,
        explanation: "Bytecode is an intermediate instruction format. CPython's evaluation machinery executes it."
    },
    {
        title: "Memory",
        kicker: "THE DATA",
        intro: "Programs need somewhere to keep the objects they work with. Understanding names and objects is essential to understanding Python.",
        explanationTitle: "Names refer to objects",
        explanation: "When you write x = 5, Python creates or uses an integer object and binds the name x to it. A variable name is not simply a labelled physical box containing a value. It is a name associated with an object.",
        code: 'x = 5\\ny = x\\nx = 9\\nprint(y)',
        fact: "Reassigning x does not automatically change y. After y = x, both names refer to the integer object representing 5. Reassigning x binds that name to a different object.",
        activityTitle: "Watch names and objects",
        activityDescription: "Step through the assignments. Observe what each name refers to.",
        activityType: "memory",
        question: "After x = 5, y = x, and x = 9, what does y refer to?",
        options: [
            "9",
            "5",
            "Nothing",
            "Both 5 and 9"
        ],
        answer: 1,
        explanation: "The name y still refers to the integer object representing 5. Reassigning x does not reassign y."
    },
    {
        title: "Processor",
        kicker: "THE HARDWARE",
        intro: "Your computer's processor performs the machine-level operations that make software execution possible.",
        explanationTitle: "Where machine instructions run",
        explanation: "CPython is itself a native program. Its instructions are executed by your computer's CPU. When CPython evaluates Python bytecode, it performs operations using native machine instructions, which may involve arithmetic, memory access, and control flow.",
        code: 'total = 10 + 5\\nprint(total)',
        fact: "The CPU does not normally execute Python bytecode directly. CPython's native interpreter code runs on the CPU and evaluates the bytecode.",
        activityTitle: "Follow the execution path",
        activityDescription: "Advance through this simplified conceptual pipeline. It illustrates the relationship between Python and the hardware.",
        activityType: "processor",
        question: "Which statement is correct?",
        options: [
            "The CPU directly executes Python source text",
            "Python bytecode is the same as CPU machine code",
            "CPython runs as native software on the CPU",
            "The CPU is another name for the Python interpreter"
        ],
        answer: 2,
        explanation: "CPython is native software. Its execution takes place on the host CPU."
    },
    {
        title: "Output",
        kicker: "THE RESULT",
        intro: "After the program performs its operations, it can produce a result. That result can be displayed, saved, transmitted, or used by another part of the program.",
        explanationTitle: "From computation to result",
        explanation: "In this example, Python calculates a value and passes it to print(). The print() function writes a textual representation to standard output, which is commonly connected to a terminal.",
        code: 'total = 10 + 5\\nprint(total)\\n\\n# Output:\\n15',
        fact: "Output is not always something printed on a screen. Programs can also write files, return values, send network data, or interact with other systems.",
        activityTitle: "Predict the program's output",
        activityDescription: "Read the program, calculate its result, and enter the value you expect to appear.",
        activityType: "output",
        question: "What does print(10 + 5) display?",
        options: [
            "10",
            "5",
            "105",
            "15"
        ],
        answer: 3,
        explanation: "Python evaluates 10 + 5 first. print() then displays the resulting value, 15."
    }
];


/* =========================================
   LESSON ELEMENTS
========================================= */

const lessonPanel = document.getElementById("journey-lesson");
const lessonCards = document.querySelectorAll(".journey-card");

const lessonStageLabel = document.getElementById("lesson-stage-label");
const lessonProgressFill = document.getElementById("lesson-progress-fill");
const lessonKicker = document.getElementById("lesson-kicker");
const lessonTitle = document.getElementById("lesson-title");
const lessonIntro = document.getElementById("lesson-intro");

const explanationTitle = document.getElementById("lesson-explanation-title");
const explanationText = document.getElementById("lesson-explanation-text");
const lessonCode = document.getElementById("lesson-code");
const lessonFact = document.getElementById("lesson-fact-text");

const activityTitle = document.getElementById("activity-title");
const activityDescription = document.getElementById("activity-description");
const activityArea = document.getElementById("activity-area");
const activityFeedback = document.getElementById("activity-feedback");

const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");

const previousButton = document.getElementById("lesson-previous");
const nextButton = document.getElementById("lesson-next");
const closeButton = document.getElementById("lesson-close");
const navigationCount = document.getElementById("lesson-nav-count");

let currentLesson = 0;
let memoryStep = 0;
let processorStep = 0;


/* =========================================
   OPEN AND RENDER LESSONS
========================================= */

function openLesson(index) {
    if (!lessonPanel || index < 0 || index >= lessons.length) return;

    currentLesson = index;

    lessonCards.forEach((card, cardIndex) => {
        const selected = cardIndex === index;

        card.classList.toggle("is-selected", selected);
        card.setAttribute("aria-expanded", String(selected));
    });

    renderLesson();

    lessonPanel.hidden = false;

    requestAnimationFrame(() => {
        lessonPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

function renderLesson() {
    const lesson = lessons[currentLesson];

    lessonStageLabel.textContent =
        `STAGE ${String(currentLesson + 1).padStart(2, "0")} / 05`;

    lessonProgressFill.style.width =
        `${((currentLesson + 1) / lessons.length) * 100}%`;

    lessonKicker.textContent = lesson.kicker;
    lessonTitle.textContent = lesson.title;
    lessonIntro.textContent = lesson.intro;

    explanationTitle.textContent = lesson.explanationTitle;
    explanationText.textContent = lesson.explanation;
    lessonCode.textContent = lesson.code;
    lessonFact.textContent = lesson.fact;

    activityTitle.textContent = lesson.activityTitle;
    activityDescription.textContent = lesson.activityDescription;

    activityFeedback.textContent =
        "Try the activity to see what happens.";
    activityFeedback.className = "activity-feedback";

    quizQuestion.textContent = lesson.question;
    quizFeedback.textContent = "";

    renderActivity(lesson.activityType);
    renderQuiz(lesson);

    previousButton.disabled = currentLesson === 0;
    nextButton.textContent =
        currentLesson === lessons.length - 1
            ? "Back to first stage ↺"
            : "Next stage →";

    navigationCount.textContent =
        `${String(currentLesson + 1).padStart(2, "0")} / 05`;
}


/* =========================================
   STAGE 01 — SOURCE CODE
========================================= */

function renderSourceActivity() {
    const card = document.createElement("div");
    card.className = "activity-card";

    const code = document.createElement("code");
    code.className = "activity-code";
    code.textContent =
        'name = "Mayo"\\nprint("Hello, " + name)';

    const label = document.createElement("p");
    label.textContent = "Which line displays a message?";

    const input = document.createElement("input");
    input.className = "activity-input";
    input.type = "number";
    input.min = "1";
    input.max = "2";
    input.placeholder = "Enter line number (1 or 2)";
    input.setAttribute("aria-label", "Enter the line number");

    const button = createActivityButton("Check my answer");

    button.addEventListener("click", () => {
        if (input.value.trim() === "2") {
            showActivityFeedback(
                "Correct. Line 2 calls print(), which writes the message to standard output.",
                "success"
            );
        } else {
            showActivityFeedback(
                "Look for the function that displays information. Which line contains print()?",
                "error"
            );
        }
    });

    card.append(code, label, input, button);
    activityArea.append(card);
}


/* =========================================
   STAGE 02 — INTERPRETER
========================================= */

function renderInterpreterActivity() {
    const card = document.createElement("div");
    card.className = "activity-card";

    const label = document.createElement("p");
    label.textContent = "Choose an expression to inspect:";

    const select = document.createElement("select");
    select.className = "activity-input";
    select.setAttribute("aria-label", "Choose an expression");

    const expressions = [
        {
            text: "12 + 4 * 2",
            result: "20",
            explanation:
                "Multiplication has higher precedence than addition. The expression is grouped as 12 + (4 * 2)."
        },
        {
            text: "(12 + 4) * 2",
            result: "32",
            explanation:
                "Parentheses group 12 + 4 first. That result is then multiplied by 2."
        },
        {
            text: "20 - 6 / 2",
            result: "17.0",
            explanation:
                "Division happens before subtraction. In Python, the / operator produces a floating-point result."
        }
    ];

    expressions.forEach((expression, index) => {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = expression.text;
        select.append(option);
    });

    const button = createActivityButton("Inspect expression");

    const result = document.createElement("div");
    result.className = "activity-feedback";
    result.textContent = "Choose an expression, then inspect it.";

    button.addEventListener("click", () => {
        const selected = expressions[Number(select.value)];

        result.textContent =
            `Result: ${selected.result}. ${selected.explanation}`;
        result.className = "activity-feedback success";
    });

    card.append(label, select, button, result);
    activityArea.append(card);
}


/* =========================================
   STAGE 03 — MEMORY
========================================= */

function renderMemoryActivity() {
    memoryStep = 0;

    const card = document.createElement("div");
    card.className = "activity-card";

    const diagram = document.createElement("div");
    diagram.className = "memory-diagram";

    const nameRow = document.createElement("div");
    nameRow.className = "memory-row";

    const xLabel = document.createElement("span");
    const xValue = document.createElement("span");

    const yLabel = document.createElement("span");
    const yValue = document.createElement("span");

    nameRow.append(xLabel, xValue);
    const secondRow = document.createElement("div");
    secondRow.className = "memory-row";
    secondRow.append(yLabel, yValue);

    const explanation = document.createElement("p");
    explanation.className = "activity-feedback";

    const button = createActivityButton("Next assignment");

    const states = [
        {
            x: "x",
            xValue: "→ 5",
            y: "y",
            yValue: "→ not assigned",
            text: "After x = 5, the name x refers to the integer object 5."
        },
        {
            x: "x",
            xValue: "→ 5",
            y: "y",
            yValue: "→ 5",
            text: "After y = x, both names refer to the same integer object."
        },
        {
            x: "x",
            xValue: "→ 9",
            y: "y",
            yValue: "→ 5",
            text: "After x = 9, x refers to a different integer object. y still refers to 5."
        }
    ];

    function updateMemory() {
        const state = states[memoryStep];

        xLabel.textContent = state.x;
        xValue.textContent = state.xValue;
        yLabel.textContent = state.y;
        yValue.textContent = state.yValue;
        explanation.textContent = state.text;

        button.textContent =
            memoryStep === states.length - 1
                ? "Start again ↺"
                : "Next assignment";
    }

    button.addEventListener("click", () => {
        memoryStep = (memoryStep + 1) % states.length;
        updateMemory();
    });

    diagram.append(nameRow, secondRow);
    card.append(diagram, explanation, button);
    activityArea.append(card);

    updateMemory();
}


/* =========================================
   STAGE 04 — PROCESSOR
========================================= */

function renderProcessorActivity() {
    processorStep = 0;

    const card = document.createElement("div");
    card.className = "activity-card";

    const pipeline = document.createElement("div");
    pipeline.className = "pipeline";

    const stages = [
        "01  Python source code",
        "02  CPython processing and compilation",
        "03  Python bytecode evaluation",
        "04  Native interpreter instructions run on CPU",
        "05  Computation produces a result"
    ];

    const stageElements = stages.map((stage) => {
        const element = document.createElement("div");
        element.className = "pipeline-step";
        element.textContent = stage;
        pipeline.append(element);
        return element;
    });

    const explanation = document.createElement("p");
    explanation.className = "activity-feedback";

    const descriptions = [
        "A programmer writes source code in Python.",
        "CPython parses the source and compiles it into bytecode.",
        "The interpreter's evaluation machinery processes Python bytecode.",
        "The native CPython program is executed by the host CPU.",
        "The program completes its computation and can produce output."
    ];

    const button = createActivityButton("Advance pipeline");

    function updatePipeline() {
        stageElements.forEach((element, index) => {
            element.classList.toggle("active", index === processorStep);
            element.classList.toggle("complete", index < processorStep);
        });

        explanation.textContent = descriptions[processorStep];

        button.textContent =
            processorStep === stages.length - 1
                ? "Restart pipeline ↺"
                : "Advance pipeline";
    }

    button.addEventListener("click", () => {
        processorStep =
            processorStep === stages.length - 1
                ? 0
                : processorStep + 1;

        updatePipeline();
    });

    card.append(pipeline, explanation, button);
    activityArea.append(card);

    updatePipeline();
}


/* =========================================
   STAGE 05 — OUTPUT
========================================= */

function renderOutputActivity() {
    const card = document.createElement("div");
    card.className = "activity-card";

    const code = document.createElement("code");
    code.className = "activity-code";
    code.textContent =
        "price = 10\\nquantity = 3\\nprint(price * quantity)";

    const label = document.createElement("p");
    label.textContent = "What number will appear in the terminal?";

    const input = document.createElement("input");
    input.className = "activity-input";
    input.type = "number";
    input.placeholder = "Predict the output";
    input.setAttribute("aria-label", "Your predicted output");

    const button = createActivityButton("Reveal my result");

    button.addEventListener("click", () => {
        if (input.value.trim() === "30") {
            showActivityFeedback(
                "Correct. 10 multiplied by 3 gives 30, which print() displays.",
                "success"
            );
        } else {
            showActivityFeedback(
                "Not quite. Follow the multiplication: price × quantity = 10 × 3.",
                "error"
            );
        }
    });

    card.append(code, label, input, button);
    activityArea.append(card);
}


/* =========================================
   ACTIVITY HELPERS
========================================= */

function createActivityButton(label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "activity-button";
    button.textContent = label;
    return button;
}

function showActivityFeedback(message, type = "") {
    activityFeedback.textContent = message;
    activityFeedback.className = `activity-feedback ${type}`;
}

function renderActivity(type) {
    activityArea.replaceChildren();

    switch (type) {
        case "source":
            renderSourceActivity();
            break;

        case "interpreter":
            renderInterpreterActivity();
            break;

        case "memory":
            renderMemoryActivity();
            break;

        case "processor":
            renderProcessorActivity();
            break;

        case "output":
            renderOutputActivity();
            break;
    }
}


/* =========================================
   KNOWLEDGE CHECK
========================================= */

function renderQuiz(lesson) {
    quizOptions.replaceChildren();

    lesson.options.forEach((optionText, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = optionText;

        button.addEventListener("click", () => {
            const allOptions = quizOptions.querySelectorAll("button");

            allOptions.forEach((option) => {
                option.disabled = true;
            });

            if (index === lesson.answer) {
                button.classList.add("correct");
                quizFeedback.textContent =
                    `Correct. ${lesson.explanation}`;
                quizFeedback.style.color = "var(--green)";
            } else {
                button.classList.add("incorrect");
                allOptions[lesson.answer].classList.add("correct");

                quizFeedback.textContent =
                    `Not quite. ${lesson.explanation}`;
                quizFeedback.style.color = "#ffadad";
            }
        });

        quizOptions.append(button);
    });
}


/* =========================================
   NAVIGATION
========================================= */

lessonCards.forEach((card) => {
    card.addEventListener("click", () => {
        openLesson(Number(card.dataset.stage));
    });
});

previousButton.addEventListener("click", () => {
    if (currentLesson > 0) {
        openLesson(currentLesson - 1);
    }
});

nextButton.addEventListener("click", () => {
    if (currentLesson === lessons.length - 1) {
        openLesson(0);
    } else {
        openLesson(currentLesson + 1);
    }
});

closeButton.addEventListener("click", () => {
    lessonPanel.hidden = true;

    lessonCards.forEach((card) => {
        card.classList.remove("is-selected");
        card.setAttribute("aria-expanded", "false");
    });
});
