const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
let counter = 0;

for (const button of buttons) {
    button.addEventListener("click", (clicked) => {
        switch (clicked.target.classList[1]) {
            case "math":
                display.textContent += ` ${clicked.target.textContent} `;
                counter = 0;
                break;
            case "num":
                if (counter === 1) {
                    display.textContent = "";
                    counter = 0;
                }    
                display.textContent += clicked.target.textContent;
                break;
            case "clear":
                display.textContent = "";
                counter = 0;
                break;
            case "equal":
                display.textContent = doMath(display.textContent);
                counter = 1;
                break;
        }
    })
}

function doMath(string) {
    const thing = string
    //     .split(" ")
    //     .map(item => {
    //     if (!isNaN(Number(item))) return Number(item)
    //         else return item;
    // })
        // .join(" ")
        .replace(/x/g, "*")
        .replace(/÷/g, "/")
        .replace(/√/g, "** 0.5")
        .replace((/\^/g), "**");
    console.log(thing);
    return eval(thing);
}