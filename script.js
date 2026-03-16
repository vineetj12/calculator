let display = document.getElementById('display');
let history = document.getElementById('history');
let currentInput = '';
let calculationHistory = [];

function appendToDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '';
    display.value = '';
    history.textContent = '';
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

function calculate() {
    try {
        // Replace × with * for evaluation
        let expression = currentInput.replace(/×/g, '*');
        
        // Basic validation
        if (expression === '' || !/[0-9]/.test(expression)) {
            display.value = 'Error';
            setTimeout(() => display.value = '', 1000);
            return;
        }

        // Evaluate the expression
        let result = eval(expression);
        
        // Handle division by zero and other errors
        if (!isFinite(result)) {
            display.value = 'Error';
            setTimeout(() => display.value = '', 1000);
            return;
        }

        // Round result to avoid floating point precision issues
        result = Math.round(result * 100000000) / 100000000;
        
        // Store in history
        calculationHistory.push(currentInput + ' = ' + result);
        if (calculationHistory.length > 3) {
            calculationHistory.shift();
        }
        
        // Update display and history
        display.value = result;
        history.textContent = calculationHistory.join(' | ');
        
        // Set current input to result for further calculations
        currentInput = result.toString();
        
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => display.value = '', 1000);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});