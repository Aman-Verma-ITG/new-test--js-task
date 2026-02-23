const inputs = document.querySelectorAll("#otp-input input");
for (let i = 0; i < inputs.length; i++) {
  const input = inputs[i];

  input.addEventListener("input", function () {
    if (input.value.length == 1 && i+1 < inputs.length) {
     inputs[i+1].focus();
    }
  });
}