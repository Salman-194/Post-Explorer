
const button = document.querySelector("#loadBtn");
const list = document.querySelector("#productList");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  list.innerHTML = "";
  status.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const items = await response.json();

    if (!Array.isArray(items) || items.length === 0) {
      status.textContent = "No products found.";
      return;
    }

    items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.title;
      list.appendChild(li);
    });

    status.textContent = "Products loaded successfully!";
  } catch (error) {
    status.textContent = "Unable to load products. Please try again.";
    console.error("API Error:", error);
  }
});
