document.getElementById("convertBtn").addEventListener("click", function () {
  const kmInput = document.getElementById("kilometers");
  const result = document.getElementById("result");

  const km = parseFloat(kmInput.value);

  if (isNaN(km) || km < 0) {
    result.textContent = "⚠️ Please enter a valid positive number!";
    result.style.color = "red";
    return;
  }

  const miles = km * 0.621371;
  result.textContent = `${km} kilometers = ${miles.toFixed(3)} miles.`;
  result.style.color = "green";
});

document.getElementById("clearBtn").addEventListener("click", function () {
  document.getElementById("kilometers").value = "";
  document.getElementById("result").textContent = "";
});
