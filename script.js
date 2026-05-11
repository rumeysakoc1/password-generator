const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+[]{}";

generateBtn.addEventListener("click", generatePassword);

function generatePassword() {
  let characters = "";

  if (uppercaseEl.checked) characters += upperChars;
  if (lowercaseEl.checked) characters += lowerChars;
  if (numbersEl.checked) characters += numberChars;
  if (symbolsEl.checked) characters += symbolChars;

  const length = lengthEl.value;

  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  passwordEl.value = password;
}

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(passwordEl.value);
  alert("Password copied!");
});