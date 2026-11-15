const form = document.getElementById("otpForm");
const inputs = [...document.querySelectorAll(".otp input")];
const verifyButton = document.getElementById("verifyButton");
const message = document.getElementById("message");
const resendLink = document.getElementById("resendLink");

const DEMO_OTP = "123456";
let verifyTimer = null;

function getCode() {
  return inputs.map(input => input.value).join("");
}

function setMessage(text, type = "") {
  message.textContent = text;
  message.className = `message${type ? " " + type : ""}`;
}

function clearMessage() {
  setMessage("");
}

function resetInputs() {
  window.clearTimeout(verifyTimer);
  inputs.forEach(input => {
    input.value = "";
    input.classList.remove("filled");
  });
  verifyButton.disabled = false;
  verifyButton.textContent = "Verify OTP";
  clearMessage();
  inputs[0].focus();
}

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    input.classList.toggle("filled", Boolean(input.value));
    clearMessage();

    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
    if (inputs.every(item => item.value)) {
      verifyButton.focus({ preventScroll: true });
    }
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].value = "";
      inputs[index - 1].classList.remove("filled");
      inputs[index - 1].focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputs[index - 1].focus();
    } else if (event.key === "ArrowRight" && index < inputs.length - 1) {
      inputs[index + 1].focus();
    } else if (event.key === "Enter") {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  input.addEventListener("paste", event => {
    event.preventDefault();
    const pasted = (event.clipboardData || window.clipboardData)
      .getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    inputs.forEach((item, i) => {
      item.value = pasted[i] || "";
      item.classList.toggle("filled", Boolean(item.value));
    });
    const nextEmpty = inputs.find(item => !item.value);
    if (nextEmpty) nextEmpty.focus();
    else verifyButton.focus();
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (verifyButton.disabled) return;

  const code = getCode();
  if (code.length !== 6) {
    setMessage("Please enter all 6 digits.");
    return;
  }

  verifyButton.disabled = true;
  verifyButton.textContent = "Verifying...";
  clearMessage();

  verifyTimer = window.setTimeout(() => {
    if (code === DEMO_OTP) {
      setMessage("OTP verified successfully!", "success");
      verifyButton.textContent = "Verified";
      verifyButton.disabled = true;
    } else {
      setMessage("Invalid OTP. Please try again.");
      verifyButton.textContent = "Verify OTP";
      verifyButton.disabled = false;
      inputs.forEach(input => {
        input.value = "";
        input.classList.remove("filled");
      });
      inputs[0].focus();
    }
  }, 650);
});

resendLink.addEventListener("click", event => {
  event.preventDefault();
  resetInputs();
  setMessage("A new demo code is ready. Use 123456.", "success");
});

window.addEventListener("load", () => inputs[0].focus());
