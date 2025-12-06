// Calculator display variables

let num1 = Number;
let num2 = Number;
let operator;



// Calculator Arithmetic Functions

const add = (a, b) => {
    return a + b;
}

const subtract = (a, b) => {
    return a - b;
} 

const multiply = (a, b) => {
    return a * b;
}

const divide = (a, b) => {
    return a / b;
}

// Operator Function

const operate = function (num1, operator, num2) {
    if(operator === ' ') {
        alert('Add an operator.');
    } 
    if(operator === '+') {
        return add(num1, num2);
    }

    if(operator === '-') {
        return subtract(num1, num2);
    }

    if(operator === '*') {
        return multiply(num1, num2);
    }

    if(operator === '/') {
       return divide(num1, num2);
    }
}