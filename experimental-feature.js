// Experimental Feature - Feature Branch
// This is the new experimental feature being developed

console.log("Running experimental feature from feature-branch!");

// Experimental calculator function
function calculate(a, b, operation) {
    switch(operation) {
        case 'add':
            return a + b;
        case 'subtract':
            return a - b;
        case 'multiply':
            return a * b;
        case 'divide':
            if (b === 0) return "Cannot divide by zero";
            return a / b;
        default:
            return "Unknown operation";
    }
}

// Experimental greeting with time
function greetWithTime(name) {
    const hour = new Date().getHours();
    let timeGreeting;
    
    if (hour < 12) timeGreeting = "Good morning";
    else if (hour < 18) timeGreeting = "Good afternoon";
    else timeGreeting = "Good evening";
    
    return `${timeGreeting}, ${name}!`;
}

module.exports = { calculate, greetWithTime };
