let firstOperand;
let secondOperand;
let operation;
let reset = 0;
const btns = document.querySelectorAll("button");
const display = document.querySelector(".display");

for (const btn of btns) {
    btn.addEventListener("mousedown", (clicked) => {
        switch (clicked.target.classList[1]) {
            case "clear":
                clearAll();
                break;
            case "backspace":
                if (display.textContent === "") return;
                display.textContent = display.textContent.slice(0, -1);
                break;
            case "sign":
                if (display.textContent === "") return;
                if (display.textContent.includes("-")) {
                    display.textContent = display.textContent.slice(1);
                } else {
                    display.textContent = `-${display.textContent}`;
                };
                break;
            case "equal":
                if (firstOperand !== undefined && operation) {
                    if (secondOperand === undefined && reset === 0) {
                        secondOperand = Number(display.textContent);
                        calculate();
                    } else if (secondOperand !== undefined && reset === 1) {
                        calculate();
                    } else return;
                };
                break;
            case "oper":
                if (display.textContent === "") return;
                if (firstOperand === undefined) {
                    firstOperand = Number(display.textContent);
                    reset = 1;
                } else if (operation && 
                            secondOperand === undefined && 
                            reset === 0) {
                    secondOperand = Number(display.textContent);
                    calculate(); 
                };
                secondOperand = undefined;
                setOperation(clicked.target.classList[2]);
                break;
            case "num":
                if (reset === 1 && firstOperand && secondOperand && operation) {
                    clearAll();
                };
                if (reset === 1 || display.textContent === "0") {
                    display.textContent = "";
                    reset = 0;
                };
                if (display.textContent.length > 13) return;
                display.textContent += clicked.target.textContent;
                break;
            case "pcnt":
                if (display.textContent === "") return;
                if (display.textContent.includes("e")) {
                    alert("No. Stop that.");
                    clearAll();
                };
                //Multiple consecutive presses of '%' zeroes out the display.
                if (((Number(display.textContent) / 100) * 1000000) % 1 !== 0) {
                    display.textContent = Math.round((Number(display.textContent) / 100) * 1000000) / 1000000;
                } else {
                    display.textContent = Number(display.textContent) / 100;
                };
                if (reset === 1 && firstOperand && secondOperand && operation) {
                    firstOperand = Number(display.textContent);
                };
                break;
            case "dec":
                if (reset === 1) {
                    display.textContent = "";
                    reset = 0;
                };
                if (display.textContent.includes(".")) {
                    return;
                } else if (display.textContent === "") {
                    display.textContent = "0."
                } else display.textContent += clicked.target.textContent;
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
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        alert("'Round these parts we don't divide by zero, partner.");
        clearAll();
        return;
    } 
    return a / b;
}

function exponentiate(a, b) {
    return a ** b;
}

function root(a, b) {
    if (b === 0) {
        alert("A zero root?! Not on my watch, buddy.");
        clearAll();
        return;
    };
    const answer = Math.abs(a) ** (1 / b);
    if (a < 0) {
        alert(`Looks like you had a negative number under the radical. Whoopsie! I went ahead and calculated it as if it was positive. Technically, to evaluate that expression you'd have to use the "imaginary number," and the result would be ${answer}i.`);
    };
    return answer;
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
    if (firstOperand !== undefined) {
        if ((firstOperand * 100000) % 1 !== 0) {
            firstOperand = Math.round(firstOperand * 100000) / 100000;
        };
        if (String(firstOperand).length > 15) {
            alert("Sorry, that result is too long for this little calculator to display.");
            clearAll();
        } else {
            display.textContent = firstOperand;
            reset = 1;
        }
    }
}

function clearAll() {
    display.textContent = "";
    firstOperand = undefined;
    secondOperand = undefined;
    operation = undefined;
    reset = 0;
}