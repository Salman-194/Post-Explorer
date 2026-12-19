
const button = document.querySelector("#checkBtn");
const result = document.querySelector("#result");

button.addEventListener("click", () => {
  result.textContent =
    "Security check: Never commit .env files or API keys to GitHub!";
});
