
const button = document.querySelector("#addBtn");
const list = document.querySelector("#cartList");
const status = document.querySelector("#status");

const item = "Laptop";

button.addEventListener("click", () => {
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!Array.isArray(cart)) {
      cart = [];
    }
  } catch {
    cart = [];
  }

  cart.push(item);

  localStorage.setItem("cart", JSON.stringify(cart));

  list.innerHTML = "";

  cart.forEach(product => {
    const li = document.createElement("li");
    li.textContent = product;
    list.appendChild(li);
  });

  status.textContent = "Item added to cart!";
});
