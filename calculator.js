function operate(num1, num2, op){
    switch(op){
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            if(num2 === 0){
                const msg = document.querySelector(".msg");
                msg.textContent = "Nigga what was that math??"
                msg.style.color = "red";
                return "Nigga no";
            }
            return divide(num1, num2);
        default:
            return num1;
    }
}

function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    return num1 / num2;
}

function removeLastestInput(displ){
    displ.textContent = displ.textContent.slice(0, -1);
}

function extractFromDisplay(displ){
    let num1, num2;
    const op = [...displ.textContent].find(ch => "+-*/".includes(ch));
    if(op){
        const nums = displ.textContent.split(op);
        num1 = +nums[0];
        if (nums[1] === "") {
            if (op === "+" || op === "-") num2 = 0;
            else if (op === "*" || op === "/") num2 = 1;
        } else {
            num2 = +nums[1];
        }
        
    }
    else{
        num1 = +displ.textContent; 
    }
    return [num1, num2, op];
}

function changeDisplay(displ, addin){
    if(addin == "C"){
        removeLastestInput(displ); 
    }
    else if(addin == "="){
        if(!displ.textContent) displ.textContent = 0;

        const [num1, num2, op] = extractFromDisplay(displ);
        displ.textContent = operate(num1, num2, op);
    }
    else if(addin == "+"||addin == "-"||addin == "*"||addin == "/"){
        if(isNaN(Number(displ.textContent.at(-1)))){
            displ.textContent = displ.textContent.slice(0, -1);
        }

        if(!displ.textContent){
            return;
        }
        if(["+", "-", "*", "/"].some(ch=>displ.textContent.includes(ch))) displ.textContent = operate(...extractFromDisplay(displ));
        displ.textContent += addin;
    }
    else displ.textContent += addin;
}

const display = document.querySelector(".screen");
const buttons = document.querySelectorAll(".layout button");
const OPERATORS = "+-*/";

buttons.forEach(button => (button.addEventListener("click", ()=>{
    changeDisplay(display, button.textContent);
})));


document.addEventListener("keydown", (e) => {
    const key = e.key;

    if("0123456789+-*/".includes(key)){
        changeDisplay(display, key);
    }
    else if(key === "Enter" || key === "="){
        e.preventDefault();
        changeDisplay(display, "=");
    }
    else if(key === "Backspace"){
        changeDisplay(display, "C");
    }
    else if(key === "Escape"){
        display.textContent = "";
    }
});
