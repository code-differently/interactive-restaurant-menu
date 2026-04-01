const buttons = document.querySelectorAll(".menu-btn");
const menuTitle = document.querySelector("#menu-title");
const menuDisplay = document.querySelector("#menu-display");

console.log(buttons);
console.log(menuTitle);
console.log(menuDisplay);

/*
- `querySelectorAll(".menu-btn")` selects all the menu buttons
- `querySelector("#menu-title")` selects the menu heading
- `querySelector("#menu-display")` selects the area where menu items will appear
*/


const menuData = {
  breakfast: [
    {
      name: "Dockside Pancake Stack",
      description: "Fluffy pancakes served with warm maple syrup",
      price: "$8"
    },
    {
      name: "Smoked Salmon Egg & Cheese Roll",
      description: "Scrambled eggs, smoked salmon, and melted cheese on a toasted roll",
      price: "$9"
    },
    {
      name: "Sunrise Fruit Bowl",
      description: "Fresh seasonal fruit served chilled",
      price: "$6"
    }
  ],
  lunch: [
    {
      name: "Mahi Sandwich",
      description: "Grilled mahi mahi served on a toasted bun with fries",
      price: "$13"
    },
    {
      name: "Crispy Fish Caesar Wrap",
      description: "Crispy fish, romaine, and Caesar dressing wrapped fresh",
      price: "$12"
    },
    {
      name: "New England Clam Chowder",
      description: "Creamy clam chowder served hot with herbs",
      price: "$8"
    }
  ],
  brunch: [
    {
      name: "Crab Cake & Waffles",
      description: "Savory crab cakes served with golden waffles",
      price: "$15"
    },
    {
      name: "Avocado Toast",
      description: "Toasted bread topped with avocado and eggs",
      price: "$10"
    },
    {
      name: "Brunch Mimosa",
      description: "A sparkling brunch favorite",
      price: "$9"
    }
  ],
  dinner: [
    {
      name: "Grilled Atlantic Salmon",
      description: "Fresh salmon served with rice and seasonal vegetables",
      price: "$18"
    },
    {
      name: "Garlic Shrimp Pasta",
      description: "Tender shrimp served over creamy garlic pasta",
      price: "$19"
    },
    {
      name: "Seaside Veggie Bowl",
      description: "Roasted vegetables over quinoa with a light citrus finish",
      price: "$15"
    }
  ],
  happyHour: [
    {
      name: "Mini Crab Sliders",
      description: "Three mini crab sliders served fresh and hot",
      price: "$7"
    },
    {
      name: "Loaded Wharf Fries",
      description: "Crispy fries topped with cheese and bacon",
      price: "$7"
    },
    {
      name: "Crispy Calamari",
      description: "Lightly fried calamari served with marinara sauce",
      price: "$8"
    }
  ],
  drinks: [
    {
      name: "Fresh Lemonade",
      description: "Cold lemonade made fresh daily",
      price: "$4"
    },
    {
      name: "Iced Coffee",
      description: "Cold brew coffee served over ice",
      price: "$5"
    },
    {
      name: "Berry Smoothie",
      description: "Mixed berries blended with yogurt",
      price: "$6"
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

  menuData[category].forEach(item => {
    const menuItem = document.createElement("div");
    menuItem.classList.add("menu-item");

    menuItem.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p class="price">${item.price}</p>
    `;

    menuDisplay.appendChild(menuItem);
  });
}

displayMenu("breakfast");
buttons[0].classList.add("active");

buttons.forEach(button => {
  button.addEventListener("click", function () {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.category;
    displayMenu(selectedCategory);
  });
});



