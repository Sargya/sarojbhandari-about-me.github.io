function calculate(event) {
    event.preventDefault();

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operator = document.querySelector('input[name="op"]:checked').value;
    let result;

    if (operator === "add") {
        result = num1 + num2;
    } else if (operator === "sub") {
        result = num1 - num2;
    } else if (operator === "mul") {
        result = num1 * num2;
    } else {
        if (num2 === 0) {
            alert("Error: Division by zero is not allowed.");
            return;
        }
        result = num1 / num2;
    }

    alert("Arithmetic Result: " + result);
}

function factorial(event) {
    event.preventDefault();

    let number = Number(document.getElementById("fact").value);

    if (number < 0 || !Number.isInteger(number)) {
        alert("Please enter a non-negative integer.");
        return;
    }

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result = result * i;
    }

    alert(number + "! = " + result);
}

function fibonacci(event) {
    event.preventDefault();

    let number = Number(document.getElementById("fib").value);

    if (number < 0 || !Number.isInteger(number)) {
        alert("Please enter a non-negative integer.");
        return;
    }

    let a = 0;
    let b = 1;
    let result = 0;

    if (number === 0) {
        result = 0;
    } else if (number === 1) {
        result = 1;
    } else {
        for (let i = 2; i <= number; i++) {
            result = a + b;
            a = b;
            b = result;
        }
    }

    alert("The " + number + "th Fibonacci number is: " + result);
}

function minmax(event) {
    event.preventDefault();

    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);
    let num3 = Number(document.getElementById("n3").value);

    let maximum = Math.max(num1, num2, num3);
    let minimum = Math.min(num1, num2, num3);
    let range = maximum - minimum;

    alert("Maximum: " + maximum + "\nMinimum: " + minimum + "\nRange: " + range);
}

function signup(event) {
    event.preventDefault();

    let firstName = document.getElementById("fname").value;
    let lastName = document.getElementById("lname").value;
    let email = document.getElementById("email").value;
    let zipCode = document.getElementById("zip").value;

    let outputString =
        "<p><b>Name:</b> " + firstName + " " + lastName +
        "<br><b>Email:</b> " + email +
        "<br><b>ZIP Code:</b> " + zipCode + "</p>";

    document.getElementById("output").innerHTML += outputString;
}