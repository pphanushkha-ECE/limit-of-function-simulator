
function calculateLimit() {
    const expression = document.getElementById("function").value;
    const point = Number(document.getElementById("point").value);
    const result = document.getElementById("result");

    try {
        if (!/^[0-9xX+\-*/().^\s]+$/.test(expression)) {
            throw new Error("Invalid function");
        }

        const formula = expression
            .replace(/[xX]/g, "(x)")
            .replace(/\^/g, "**");

        const fn = new Function(
            "x",
            "return " + formula + ";"
        );

        const h = 0.000001;
        const left = fn(point - h);
        const right = fn(point + h);

        if (!Number.isFinite(left) || !Number.isFinite(right)) {
            throw new Error("Cannot calculate this limit");
        }

        const exists = Math.abs(left - right) < 0.001;

        result.innerHTML = `
            <h3>Limit Results</h3>
            <p>Left Hand Limit: ${left.toFixed(5)}</p>
            <p>Right Hand Limit: ${right.toFixed(5)}</p>
            <h3>${exists ? "Limit Exists" : "Limit Does Not Exist"}</h3>
            <h2>${exists ? "Answer: " + ((left + right)/2).toFixed(5) : "Limit does not exist"}</h2>
        `;
    } catch (error) {
        result.innerHTML = "Invalid input! Please check your function.";
        console.log("JavaScript connected successfully!");
    }
}
