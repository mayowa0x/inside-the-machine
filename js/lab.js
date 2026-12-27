
const sourceLines = document.querySelectorAll(".source-line");
const stepCounter = document.getElementById("step-counter");

const stageIcon = document.getElementById("stage-icon");
const stageCategory = document.getElementById("stage-category");
const stageTitle = document.getElementById("stage-title");
const stageDescription = document.getElementById("stage-description");
const stageOperation = document.getElementById("stage-operation");

const memoryContent = document.getElementById("memory-content");
const terminalContent = document.getElementById("terminal-content");
const outputStatus = document.getElementById("output-status");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const resetButton = document.getElementById("reset-button");
const runAllButton = document.getElementById("run-all-button");

const progressFill = document.getElementById("progress-fill");

const xInput = document.getElementById("x-input");
const addInput = document.getElementById("add-input");
const generatedCode = document.getElementById("generated-code");
const inputError = document.getElementById("input-error");
const applyExperimentButton = document.getElementById("apply-experiment");
const instructionList = document.getElementById("instruction-list");

let steps = [];
let currentStep = 0;
let runInterval = null;

const instructionDescriptions = [
    "Read the integer value supplied by the source code.",
    "Associate the name x with its integer object.",
    "Read the object currently referenced by x.",
    "Read the second integer value.",
    "Perform the addition operation.",
    "Associate the name y with the resulting integer object.",
    "Retrieve the object referenced by y.",
    "Pass the value to the output operation."
];

function createSteps(x, addend) {
    const result = x + addend;

    return [
        {
            icon: "⌘",
            category: "SOURCE CODE",
            title: "The program is ready.",
            description:
                "The source code contains three statements. The execution model is ready to follow them.",
            operation:
                "Source code: x = " + x + "; y = x + " + addend + "; print(y)",
            line: 0,
            memory: [],
            output: null,
            instructions: []
        },
        {
            icon: "⌕",
            category: "PARSING",
            title: "Python analyses the source.",
            description:
                "CPython parses the source code and checks whether its structure follows Python's grammar.",
            operation:
                "Source text is analysed and represented as an abstract syntax tree.",
            line: 0,
            memory: [],
            output: null,
            instructions: []
        },
        {
            icon: "⚙",
            category: "COMPILATION",
            title: "The code is compiled.",
            description:
                "CPython compiles the parsed program into bytecode. This bytecode is designed for the Python execution machinery, not directly for the physical CPU.",
            operation:
                "Source code → Abstract Syntax Tree → Bytecode",
            line: 0,
            memory: [],
            output: null,
            instructions: []
        },
        {
            icon: "01",
            category: "NAME BINDING",
            title: "The name x is assigned.",
            description:
                "The integer object represented by " + x + " is associated with the name x in the program's namespace.",
            operation:
                "Bind the name x to the integer object " + x + ".",
            line: 1,
            memory: [
                { name: "x", value: x, reference: "Integer object" }
            ],
            output: null,
            instructions: [0, 1]
        },
        {
            icon: "+",
            category: "ARITHMETIC",
            title: "The addition is evaluated.",
            description:
                "The program retrieves the object referenced by x, adds " +
                addend +
                ", and produces the integer result " +
                result +
                ".",
            operation:
                x + " + " + addend + " = " + result,
            line: 2,
            memory: [
                { name: "x", value: x, reference: "Integer object" },
                { name: "y", value: result, reference: "Integer object" }
            ],
            output: null,
            instructions: [2, 3, 4, 5]
        },
        {
            icon: "↗",
            category: "OUTPUT",
            title: "The result is displayed.",
            description:
                "The program retrieves the object referenced by y and passes it to print(). The output appears in the terminal.",
            operation:
                "print(" + result + ")",
            line: 3,
            memory: [
                { name: "x", value: x, reference: "Integer object" },
                { name: "y", value: result, reference: "Integer object" }
            ],
            output: result,
            instructions: [6, 7]
        }
    ];
}

function renderMemory(memory) {
    memoryContent.innerHTML = "";

    if (memory.length === 0) {
        memoryContent.innerHTML = `
            <div class="memory-empty">
                No variables have been assigned yet.
            </div>
        `;
        return;
    }

    memory.forEach((item) => {
        const row = document.createElement("div");
        row.className = "memory-row";

        const name = document.createElement("span");
        name.className = "memory-name";
        name.textContent = item.name;

        const reference = document.createElement("span");
        reference.className = "memory-reference";
        reference.textContent = item.reference;

        const value = document.createElement("span");
        value.className = "memory-value";
        value.textContent = String(item.value);

        row.append(name, reference, value);
        memoryContent.appendChild(row);
    });
}

function renderOutput(output) {
    terminalContent.innerHTML = "";

    if (output === null) {
        const muted = document.createElement("span");
        muted.className = "terminal-muted";
        muted.textContent = "Output will appear here.";

        terminalContent.appendChild(muted);
        outputStatus.textContent = "WAITING";
        return;
    }

    const prompt = document.createElement("span");
    prompt.className = "terminal-line terminal-muted";
    prompt.textContent = ">>> print(y)";

    const result = document.createElement("span");
    result.className = "terminal-line";
    result.textContent = String(output);

    terminalContent.append(prompt, result);
    outputStatus.textContent = "COMPLETED";
}

function renderInstructions(activeInstructions) {
    instructionList.innerHTML = "";

    if (activeInstructions.length === 0) {
        const empty = document.createElement("div");
        empty.className = "instruction-empty";
        empty.textContent =
            "Advance the execution trace to inspect the conceptual operations.";

        instructionList.appendChild(empty);
        return;
    }

    instructionDescriptions.forEach((description, index) => {
        const item = document.createElement("div");
        item.className = "instruction-item";

        if (activeInstructions.includes(index)) {
            item.classList.add("active");
        }

        const number = document.createElement("span");
        number.className = "instruction-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const text = document.createElement("span");
        text.className = "instruction-text";
        text.textContent = description;

        item.append(number, text);
        instructionList.appendChild(item);
    });
}

function renderStep() {
    const step = steps[currentStep];

    stepCounter.textContent =
        "STEP " + currentStep + " / " + (steps.length - 1);

    stageIcon.textContent = step.icon;
    stageCategory.textContent = step.category;
    stageTitle.textContent = step.title;
    stageDescription.textContent = step.description;
    stageOperation.textContent = step.operation;

    sourceLines.forEach((line) => {
        const lineNumber = Number(line.dataset.line);

        line.classList.toggle(
            "active",
            lineNumber === step.line
        );
    });

    renderMemory(step.memory);
    renderOutput(step.output);
    renderInstructions(step.instructions);

    previousButton.disabled = currentStep === 0;
    nextButton.disabled = currentStep === steps.length - 1;

    progressFill.style.width =
        (currentStep / (steps.length - 1)) * 100 + "%";
}

function stopRun() {
    if (runInterval !== null) {
        clearInterval(runInterval);
        runInterval = null;
    }

    runAllButton.disabled = false;
    runAllButton.textContent = "Run all ↗";
}

function nextStep() {
    if (currentStep < steps.length - 1) {
        currentStep++;
        renderStep();
    }

    if (currentStep === steps.length - 1) {
        stopRun();
    }
}

function previousStep() {
    stopRun();

    if (currentStep > 0) {
        currentStep--;
        renderStep();
    }
}

function resetExperiment() {
    stopRun();
    currentStep = 0;
    renderStep();
}

function runAllSteps() {
    if (runInterval !== null) {
        return;
    }

    if (currentStep === steps.length - 1) {
        resetExperiment();
    }

    runAllButton.disabled = true;
    runAllButton.textContent = "Running...";

    runInterval = setInterval(() => {
        if (currentStep < steps.length - 1) {
            currentStep++;
            renderStep();
        }

        if (currentStep === steps.length - 1) {
            stopRun();
        }
    }, 1400);
}

function updateGeneratedCode(x, addend) {
    generatedCode.textContent =
        "x = " + x + "\n" +
        "y = x + " + addend + "\n" +
        "print(y)";

    const sourceCodeLines = [
        "x = " + x,
        "y = x + " + addend,
        "print(y)"
    ];

    sourceLines.forEach((line, index) => {
        const code = line.querySelector("code");

        if (code && sourceCodeLines[index]) {
            code.textContent = sourceCodeLines[index];
        }
    });
}

function applyCustomExperiment() {
    stopRun();

    inputError.textContent = "";

    const rawX = xInput.value.trim();
    const rawAddend = addInput.value.trim();

    if (rawX === "" || rawAddend === "") {
        inputError.textContent =
            "Enter a value in both fields before applying the experiment.";
        return;
    }

    const x = Number(rawX);
    const addend = Number(rawAddend);

    if (
        !Number.isInteger(x) ||
        !Number.isInteger(addend) ||
        x < -999 ||
        x > 999 ||
        addend < -999 ||
        addend > 999
    ) {
        inputError.textContent =
            "Use whole numbers between -999 and 999.";
        return;
    }

    steps = createSteps(x, addend);
    currentStep = 0;

    updateGeneratedCode(x, addend);
    renderStep();

    inputError.textContent = "";
}

previousButton.addEventListener("click", previousStep);
nextButton.addEventListener("click", nextStep);
resetButton.addEventListener("click", resetExperiment);
runAllButton.addEventListener("click", runAllSteps);
applyExperimentButton.addEventListener("click", applyCustomExperiment);

// Initial experiment
steps = createSteps(5, 3);
renderStep();
