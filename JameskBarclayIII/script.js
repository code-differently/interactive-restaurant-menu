
const buttons = document.querySelectorAll(".menu-btn");
const menuDisplay = document.getElementById("menu-display");
const menuTitle = document.getElementById("menu-title");
const weekendMessage = document.getElementById("weekend-message");

const menu = {
  breakfast: [
    "Pancakes - $8",
    "Eggs & Bacon - $10",
    "French Toast - $9"
  ],
  brunch: [
    "Chicken & Waffles - $12",
    "Avocado Toast - $10",
    "Omelette - $11"
  ],
  lunch: [
    "Cheeseburger - $12",
    "Grilled Chicken Sandwich - $11",
    "Caesar Salad - $9"
  ],
  dinner: [
    "Steak - $20",
    "Salmon - $18",
    "Pasta - $15"
  ],
  desserts: [
    "Ice Cream - $5",
    "Cheesecake - $6",
    "Brownie - $4"
  ],
  drinks: [
    "Soda - $2",
    "Juice - $3",
    "Coffee - $3"
  ]
};


buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    const category = button.getAttribute("data-category");


    menuTitle.textContent = category.toUpperCase();

    menuDisplay.innerHTML = "";

    if (category === "brunch") {
      weekendMessage.style.display = "block";
    } else {
      weekendMessage.style.display = "none";
    }

    const items = menu[category];

    items.forEach(function(item) {
      const p = document.createElement("p");
      p.textContent = item;
      menuDisplay.appendChild(p);
    });
  });
});