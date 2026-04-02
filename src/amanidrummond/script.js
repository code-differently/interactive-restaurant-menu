// LOADING (longer + smoother)
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 800); // fade out time

  }, 2500); // ⬅️ how long it stays visible (2.5 seconds)
});

// Glowing cursor effect
const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});

// Cart / checkout system
const cart = [];
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartPanel = document.getElementById("cartPanel");
const toggleCartBtn = document.getElementById("toggleCartBtn");

toggleCartBtn.addEventListener("click", () => {
  cartPanel.classList.toggle("open");
});

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart">Your cart is empty.</div>';
    cartTotal.textContent = "0";
    return;
  }

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <div class="cart-item-name">${item.name}</div>
      <div class="cart-item-price">$${item.price}</div>
    `;
    cartItems.appendChild(itemDiv);
  });

  cartTotal.textContent = total;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Checkout complete! Thank you for ordering from Gangstaneli Café.");
  cart.length = 0;
  updateCart();
  cartPanel.classList.remove("open");
}