let firstOperand;
let secondOperand;
let operation;
let reset = 0;
const btns = document.querySelectorAll("button");
const display = document.querySelector(".display");

for (const btn of btns) {
    btn.addEventListener("click", (clicked) => {
        switch (clicked.target.classList[1]) {
            case "clear":
                display.textContent = "";
                firstOperand = undefined;
                secondOperand = undefined;
                operation = undefined;
                reset = 0;
                break;
            case "equal":
                if (!secondOperand) secondOperand = Number(display.textContent);
                calculate();
                break;
            case "oper":
                if (operation) {
                    secondOperand = Number(display.textContent);
                    calculate(); 
                } else {
                    firstOperand = Number(display.textContent);
                    display.textContent = "";
                };
                setOperation(clicked.target.classList[2]);
                break;
            case "num":
                if (reset === 1) {
                    display.textContent = "";
                    operation = undefined;
                    secondOperand = undefined;
                    reset = 0;
                }    
                display.textContent += clicked.target.textContent;
                break;
        }
        console.clear();
        console.log(`reset = ${reset}`);
        console.log(`Operand 1 is ${firstOperand}`);
        console.log(`Operand 2 is ${secondOperand}`);
        console.log(`Operation is ${operation}`);
    })
}

function add(a, b) {
    return Math.round((a + b) * 1000) / 1000;
}

function subtract(a, b) {
    return Math.round((a - b) * 1000) / 1000;
}

function multiply(a, b) {
    return Math.round((a * b) * 1000) / 1000;
}

function divide(a, b) {
    return Math.round((a / b) * 1000) / 1000;
}

function exponentiate(a, b) {
    return Math.round((a ** b) * 1000) / 1000;
}

function root(a, b = 2) {
    return Math.round((a ** (1 / b)) * 1000) / 1000;
}

function setOperation(choice) {
    switch (choice) {
        case "add":
            operation = add;
            break;
        case "sub":
            operation = subtract;
            break;
        case "mlt":
            operation = multiply;
            break;
        case "div":
            operation = divide;
            break;
        case "sqrt":
            operation = root;
            break;
        case "exp":
            operation = exponentiate;
            break;
    }
}

function calculate() {
    firstOperand = operation(firstOperand, secondOperand);
    display.textContent = firstOperand;
    reset = 1;
}