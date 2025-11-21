function press(val) {
    document.getElementById("screen").value += val;
}

function clearScreen() {
    document.getElementById("screen").value = "";
}

function solve() {
    let exp = document.getElementById("screen").value;
    try {
        document.getElementById("screen").value = eval(exp);
    } catch {
        document.getElementById("screen").value = "Error";
    }
}