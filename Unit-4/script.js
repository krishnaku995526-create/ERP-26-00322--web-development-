// Read the two numbers entered by the user.
function getNumbers() {
    const first = document.getElementById("number1").value;
    const second = document.getElementById("number2").value;

    if (first === "" || second === "") {
        showResult("Please enter both numbers.");
        return null;
    }

    return [Number(first), Number(second)];
}

// Display the answer on the webpage using the DOM.
function showResult(message) {
    document.getElementById("result").textContent = message;
}

function addNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;
    showResult("Result: " + (numbers[0] + numbers[1]));
}

function subtractNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;
    showResult("Result: " + (numbers[0] - numbers[1]));
}

function multiplyNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;
    showResult("Result: " + (numbers[0] * numbers[1]));
}

function divideNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;

    if (numbers[1] === 0) {
        showResult("Cannot divide by zero.");
        return;
    }

    showResult("Result: " + (numbers[0] / numbers[1]));
}

// addEventListener() runs the matching function when a button is clicked.
document.getElementById("add").addEventListener("click", addNumbers);
document.getElementById("subtract").addEventListener("click", subtractNumbers);
document.getElementById("multiply").addEventListener("click", multiplyNumbers);
document.getElementById("divide").addEventListener("click", divideNumbers);
