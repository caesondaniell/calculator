const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

for (const button of buttons) {
    button.addEventListener("click", (clicked) => {
        switch (clicked.target.classList[1]) {
            case "math":
                display.textContent += ` ${clicked.target.textContent} `;
                break;
            case "num":
                display.textContent += clicked.target.textContent;
                break;
            case "clear":
                display.textContent = "";
                break;
        }
    })
}

const testEquation = "6 + 4";
console.log(testEquation);