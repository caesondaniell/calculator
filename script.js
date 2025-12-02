let firstOperand;
let secondOperand;
let operation;
let reset = 0;
const btns = document.querySelectorAll("button");
const display = document.querySelector(".display");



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
    return a / b;
}

function exponentiate(a, b) {
    return a ** b;
}

function root(a, b = 2) {
    return a ** (1 / b);
}