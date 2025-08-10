const userInput = document.getElementById("user-input");
const checkButton = document.getElementById("check-btn");
const clearButton = document.getElementById("clear-btn");
const results = document.getElementById("results-div");

//Clear Button Logic
clearButton.addEventListener("click", clearResults)

function clearResults() {
    results.innerHTML = "";
    userInput.value = "";
};

//Check Button Logic
checkButton.addEventListener("click", numberToArray);

function numberToArray(num) {
    if (userInput.value == "") {
        alert("Please provide a phone number");
    } else {
    num = userInput.value;
    console.log(num.length);
    const matchRegex = /^[1\s]?\d{10}$/
    const testNum = num.replace(/\D/g, "");
    console.log(testNum);

    if (matchRegex.test(num.replace(/\D/g,""))) { 
        const div = document.createElement("div");
        div.className = "result-box";
        results.appendChild(div);
        div.innerText += "Valid US number: \n" + num + "\n";
    } else {
        const div = document.createElement("div");
        div.className = "result-box";
        results.appendChild(div);
        div.innerText += "Invalid US number: \n" + num + "\n";
        }
    }
};