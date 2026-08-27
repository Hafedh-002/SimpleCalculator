let expression = document.getElementById("expression");
let result = document.getElementById("result");

let firstNumber = "";
let secondNumber = "";
let operator = "";

function addNumber(number) {
    secondNumber += number;
    result.textContent = secondNumber;
}

document.getElementById("button0").addEventListener("click", function() {
    addNumber("0");
});

document.getElementById("button1").addEventListener("click", function() {
    addNumber("1");
});

document.getElementById("button2").addEventListener("click", function() {
    addNumber("2");
});

document.getElementById("button3").addEventListener("click", function() {
    addNumber("3");
});

document.getElementById("button4").addEventListener("click", function() {
    addNumber("4");
});

document.getElementById("button5").addEventListener("click", function() {
    addNumber("5");
});

document.getElementById("button6").addEventListener("click", function() {
    addNumber("6");
});

document.getElementById("button7").addEventListener("click", function() {
    addNumber("7");
});

document.getElementById("button8").addEventListener("click", function() {
    addNumber("8");
});

document.getElementById("button9").addEventListener("click", function() {
    addNumber("9");
});


function chooseOperator(symbol) {

    if (secondNumber === "") {
        return;
    }

    firstNumber = secondNumber;
    operator = symbol;

    expression.textContent = firstNumber + " " + symbol;
    secondNumber = "";

    result.textContent = "0";
}


document.getElementById("buttonPlus").addEventListener("click", function() {
    chooseOperator("+");
});

document.getElementById("buttonMinus").addEventListener("click", function() {
    chooseOperator("−");
});

document.getElementById("buttonMultiply").addEventListener("click", function() {
    chooseOperator("×");
});

document.getElementById("buttonDivide").addEventListener("click", function() {
    chooseOperator("÷");
});


document.getElementById("buttonEquals").addEventListener("click", function() {

    if (firstNumber === "" || secondNumber === "" || operator === "") {
        return;
    }

    let number1 = Number(firstNumber);
    let number2 = Number(secondNumber);

    let answer;

    if (operator === "+") {
        answer = number1 + number2;
    }
    else if (operator === "−") {
        answer = number1 - number2;
    }
    else if (operator === "×") {
        answer = number1 * number2;
    }
    else if (operator === "÷") {

        if (number2 === 0) {
            result.textContent = "Error";
            return;
        }

        answer = number1 / number2;
    }

    expression.textContent =
        firstNumber + " " + operator + " " + secondNumber;

    result.textContent = answer;

    firstNumber = "";
    secondNumber = String(answer);
    operator = "";
});


document.getElementById("buttonClear").addEventListener("click", function() {

    expression.textContent = "";
    result.textContent = "0";

    firstNumber = "";
    secondNumber = "";
    operator = "";
});