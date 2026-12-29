
function calculateLimit() {
    const expression = document.getElementById("function").value.trim();
    const point = Number(document.getElementById("point").value);
    const result = document.getElementById("result");

    try {
        if (!expression || !Number.isFinite(point)) {
            throw new Error("Enter a valid function and limit point.");
        }

        if (typeof math === "undefined") {
            throw new Error("Math.js not loaded. Check internet connection.");
        }

        // Compile the mathematical expression
        const compiled = math.compile(expression);

        // Evaluate function near the limit point
        function calculate(x) {
            const value = compiled.evaluate({ x: x });

            if (typeof value !== "number" || !Number.isFinite(value)) {
                return NaN;
            }
            return value;
        }

        const steps = [0.01, 0.001, 0.0001, 0.00001];
        const leftValues = [];
        const rightValues = [];

        steps.forEach(h => {
            leftValues.push(calculate(point - h));
            rightValues.push(calculate(point + h));
        });

        const left = leftValues[leftValues.length - 1];
        const right = rightValues[rightValues.length - 1];

        const leftOK = Number.isFinite(left);
        const rightOK = Number.isFinite(right);

        const leftStable = leftOK &&
            Math.abs(leftValues[2] - leftValues[3]) < 0.001;

        const rightStable = rightOK &&
            Math.abs(rightValues[2] - rightValues[3]) < 0.001;

        const exists = leftStable && rightStable &&
            Math.abs(left - right) < 0.001;
            let rawAnswer = (left + right) / 2;

if (Math.abs(rawAnswer) < 0.0005) {
    rawAnswer = 0;
}

        result.innerHTML = `
            <h3>Limit Calculation Results</h3>
            <br>
            <p><b>Function:</b> ${expression}</p>
            <p><b>Limit Point:</b> ${point}</p>
            <br>
            <p><b>Left Hand Limit:</b>
            ${leftOK ? left.toFixed(6) : "Undefined"}</p>
            <p><b>Right Hand Limit:</b>
            ${rightOK ? right.toFixed(6) : "Undefined"}</p>
            <br>
            <h3>${exists ? "Limit Exists" : "Limit Does Not Exist or Needs Further Analysis"}</h3>
            <h2>${exists ? "Answer: " + rawAnswer.toFixed(6) : "Not determined"}</h2>
        `;

    } catch (error) {
        result.innerHTML = "Error: " + error.message;
    }
}

