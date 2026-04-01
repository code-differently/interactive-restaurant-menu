const buttons = document.querySelectorAll(".menu-btn");
const menuTitle = document.querySelector("#menu-title");
const menuDisplay = document.querySelector("#menu-display");

const menuData = {
  breakfast: [
    {
      name: "Krusty Krab Omelette",
      description: "A fluffy three-egg omelet stuffed with cheese, sausage, and seaweed-style spinach, served with coral hash browns.",
      price: "$8"
    },
    {
      name: "Squidward's Canned Bread",
      description: "Canned bread served with a side of disappointment",
      price: "$7"
    },
    {
      name: "Bikini Bottom Breakfast Burrito",
      description: "Scrambled eggs, crispy bacon, cheese, and potatoes wrapped in a warm tortilla with sandy salsa.",
      price: "$6"
    }
  ],
  lunch: [
    {
      name: "Krabby Patty",
      description: "THE burger. Secret sauce, lettuce, cheese, tomato, onion on a sesame bun",
      price: "$12"
    },
    {
      name: "Sandy's Texas Pulled Pork",
      description: "Slow-smoked pulled pork sandwich with coleslaw on a brioche bun",
      price: "$11"
    },
    {
      name: "Jellyfish Fields Salad",
      description: "Mixed greens, pickled beets, goat cheese & honey-lemon dressing. Stings in a good way!",
      price: "$7"
    }
  ],
  brunch: [
    {
      name: "SpongeBob's Pineapple French Toast",
      description: "Thick-cut French toast topped with caramelized pineapple and powdered sugar.",
      price: "$14"
    },
    {
      name: "Patrick's Starfish Waffles",
      description: "Crispy waffles shaped like starfish, served with strawberry syrup and whipped cream.",
      price: "$10"
    },
    {
      name: "Gary's Snail Porridge",
      description: "Creamy oatmeal porridge with a swirl of honey and a sprinkle of cinnamon, served with a side of snail-shaped cookies.",
      price: "$9"
    }
  ],
  dinner: [
    {
      name: "Krab's Surf and Turf",
      description: "Grilled Krabby Patty topped with a succulent lobster tail, served with seaweed salad and coral rice.",
      price: "$18"
    },
    {
      name: "Spongebob's Sea Salt Pasta",
      description: "Creamy Alfredo pasta with grilled chicken and garlic bread.",
      price: "$19"
    },
    {
      name: "Barnacle Boy's Seafood Platter",
      description: "Golden fried shrimp, crispy fish fillets, and seasoned sea fries served with tartar sauce and lemon.",
      price: "$15"
    }
  ],
  dessert: [
    {
      name: "Triple Gooberry Surprise",
      description: "A massive mountain of ice cream, syrup, whipped cream, and gooberries.",
      price: "$7"
    },
    {
      name: "Kelp Pie",
      description: "Sweet green kelp pie with flaky crust and gooey filling.",
      price: "$6"
    },
    {
      name: "Plankton's Chum Ice Cream",
      description: "A mysterious and slightly questionable ice cream flavor that only Plankton would dare to eat.",
      price: "$5"
    }
  ],
  happyHour: [
    {
      name: "Jellyfish Sliders",
      description: "Mini Krabby Patty sliders served with sea-salt fries.",
      price: "$6"
    },
    {
      name: "Coral Calamari",
      description: "Crispy calamari rings with spicy coral sauce.",
      price: "$7"
    },
    {
      name: "Bikini Bottom Nachos",
      description: "Loaded nachos with cheese, jalapeños, and chum chili.",
      price: "$6"
    }
  ],
  drinks: [
    {
      name: "Goofy Goober Milkshake",
      description: "Vanilla milkshake topped with whipped cream and sprinkles.",
      price: "$4"
    },
    {
      name: "Ocean Water Soda",
      description: "Blue raspberry soda with a hint of coconut, served with a gummy fish garnish.",
      price: "$5"
    },
    {
      name: "Diet Dr. Kelp",
      description: "A refreshing sugar-free sea soda with a crisp and bubbly finish.",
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
    dessert: "Dessert Menu",
    happyHour: "Happy Hour Menu",
    drinks: "Drinks Menu"
  };

  menuTitle.textContent = categoryTitles[category];

  menuData[category].forEach(item => {
    const menuItem = document.createElement("div");
    menuItem.classList.add("menu-item");

    // dotted-leader layout: NAME ......... PRICE
    menuItem.innerHTML = `
      <div class="menu-item-header">
        <h3>${item.name}</h3>
        <span class="leader"></span>
        <span class="price">${item.price}</span>
      </div>
      <p>${item.description}</p>
    `;

    menuDisplay.appendChild(menuItem);
  });
}

displayMenu("breakfast");

buttons.forEach(button => {
  button.addEventListener("click", function () {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const selectedCategory = button.dataset.category;
    displayMenu(selectedCategory);
  });
});