const buttons = document.querySelectorAll(".menu-btn");
const menuTitle = document.querySelector("#menu-title");
const menuDisplay = document.querySelector("#menu-display");

const menuData = {
  breakfast: [
    {
      name: "Tamago Morning Roll",
      description: "Sweet egg roll with avocado and cucumber for a light morning start.",
      price: "$8"
    },
    {
      name: "Smoked Salmon Rice Bowl",
      description: "Steamed rice topped with smoked salmon and pickled vegetables.",
      price: "$10"
    },
    {
      name: "Miso Soup & Onigiri Set",
      description: "Warm miso soup served with two salmon rice balls.",
      price: "$9"
    }
  ],
  lunch: [
    {
      name: "California Roll Combo",
      description: "Classic California roll served with seaweed salad.",
      price: "$12"
    },
    {
      name: "Spicy Tuna Bento",
      description: "Spicy tuna roll with rice, dumplings, and cucumber salad.",
      price: "$14"
    },
    {
      name: "Teriyaki Chicken Bowl",
      description: "Grilled chicken over rice with teriyaki glaze.",
      price: "$13"
    }
  ],
  brunch: [
    {
      name: "Sakura Brunch Sampler",
      description: "Assorted sushi, tamago, fruit, and green tea.",
      price: "$16"
    },
    {
      name: "Avocado Crab Toast",
      description: "Toasted bread topped with crab mix, avocado, and sesame.",
      price: "$11"
    },
    {
      name: "Matcha Pancake Bites",
      description: "Mini fluffy pancakes topped with matcha cream.",
      price: "$10"
    }
  ],
  dinner: [
    {
      name: "Chef's Omakase Plate",
      description: "A premium selection of sushi and sashimi chosen by the chef.",
      price: "$28"
    },
    {
      name: "Dragon Roll Deluxe",
      description: "Eel, crab, avocado, and eel sauce over a crispy roll.",
      price: "$19"
    },
    {
      name: "Salmon Hibachi Plate",
      description: "Grilled salmon with fried rice and stir-fried vegetables.",
      price: "$22"
    }
  ],
  happyHour: [
    {
      name: "Crunchy Shrimp Roll",
      description: "Crispy shrimp roll served in happy hour portions.",
      price: "$7"
    },
    {
      name: "Gyoza Bites",
      description: "Pan-seared dumplings with soy dipping sauce.",
      price: "$6"
    },
    {
      name: "Spicy Edamame",
      description: "Steamed edamame tossed in garlic chili sauce.",
      price: "$5"
    }
  ],
  drinks: [
    {
      name: "Lychee Sparkler",
      description: "Chilled lychee soda with citrus and mint.",
      price: "$5"
    },
    {
      name: "Iced Matcha Latte",
      description: "Smooth iced matcha with creamy milk.",
      price: "$6"
    },
    {
      name: "Yuzu Lemon Tea",
      description: "Refreshing citrus tea served over ice.",
      price: "$5"
    }
  ]
};

function displayMenu(category) {
  menuDisplay.innerHTML = "";

  const categoryTitles = {
    breakfast: "Breakfast Menu",
    lunch: "Lunch Menu",
    brunch: "Brunch Menu",
    dinner: "Dinner Menu",
    happyHour: "Happy Hour Menu",
    drinks: "Drinks Menu"
  };

  menuTitle.textContent = categoryTitles[category];

  menuData[category].forEach((item) => {
    const menuItem = document.createElement("div");
    menuItem.classList.add("menu-item");

   menuItem.innerHTML = `
  <div class="menu-image"></div>
  <h3>${item.name}</h3>
  <p>${item.description}</p>
  <p class="price">${item.price}</p>
`;

    menuDisplay.appendChild(menuItem);
  });
}

displayMenu("breakfast");
buttons[0].classList.add("active");

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.category;
    displayMenu(selectedCategory);
  });
});