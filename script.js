function getValues() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  return [num1, num2];
}

function add() {
  let [a, b] = getValues();
  document.getElementById("result").innerHTML = "Result: " + (a + b);
}

function subtract() {
  let [a, b] = getValues();
  document.getElementById("result").innerHTML = "Result: " + (a - b);
}

function multiply() {
  let [a, b] = getValues();
  document.getElementById("result").innerHTML = "Result: " + a * b;
}

function divide() {
  let [a, b] = getValues();
  document.getElementById("result").innerHTML = "Result: " + a / b;
}
