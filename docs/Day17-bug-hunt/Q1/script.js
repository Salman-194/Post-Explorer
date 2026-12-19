
const form = document.querySelector("#signup");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();

  if (name.length < 3) {
    alert("Name too short");
    return;
  }

  document.querySelector("#result").textContent =
    "Welcome " + name;
});
