const buttons = document.querySelectorAll(".menu-btn");
const menuTitle = document.querySelector("#menu-title");
const menuDisplay = document.querySelector("#menu-display");

console.log(buttons);
console.log(menuTitle);
console.log(menuDisplay);

const menuData = {
  
   breakfast: [
    { name: "Brioche French Toast", description: "Thick-cut brioche with vanilla cream and fresh berries", price: "$14" },
    { name: "Smoked Salmon Benedict", description: "Poached eggs, smoked salmon, hollandaise on toasted brioche", price: "$16" },
    { name: "Château Morning Plate", description: "Soft scrambled eggs, truffle butter, and seasonal greens", price: "$15" }
],
  lunch: [
    { name: "Seared Tuna Niçoise", description: "Seared ahi tuna over mixed greens, olives, and soft egg", price: "$18" },
    { name: "Truffle Grilled Cheese", description: "Aged gruyère and black truffle on sourdough", price: "$16" },
    { name: "Château Steak Salad", description: "Sliced filet over arugula with shaved parmesan and lemon", price: "$19" }
],
brunch: [
    { name: "Lobster Eggs Benedict", description: "Poached eggs and butter-poached lobster on brioche", price: "$22" },
    { name: "Truffle Avocado Toast", description: "Whipped ricotta, avocado, and black truffle on sourdough", price: "$17" },
    { name: "Château Mimosa Flight", description: "Three house mimosas — classic, peach, and blood orange", price: "$18" }
],
dinner: [
    { name: "Filet Mignon", description: "8oz center-cut filet with red wine reduction and asparagus", price: "$42" },
    { name: "Pan-Seared Sea Bass", description: "Chilean sea bass with saffron beurre blanc and wild rice", price: "$38" },
    { name: "Wagyu Beef Risotto", description: "Slow-cooked wagyu over truffle parmesan risotto", price: "$44" }
],
happyHour: [
    { name: "Tuna Tartare", description: "Fresh ahi tuna with sesame, avocado, and wonton crisps", price: "$14" },
    { name: "Wagyu Sliders", description: "Three wagyu beef sliders with aged cheddar and truffle aioli", price: "$16" },
    { name: "Burrata & Prosciutto", description: "Fresh burrata with prosciutto, fig jam, and crostini", price: "$15" }
],
drinks: [
    { name: "Château Old Fashioned", description: "Bourbon, house bitters, orange peel, smoked cherry", price: "$16" },
    { name: "Gold Rush", description: "Honey whiskey, fresh lemon, and 24k gold shimmer", price: "$18" },
    { name: "La Vie en Rosé", description: "Premium rosé with elderflower and fresh raspberries", price: "$14" }
],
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
buttons.forEach(button => {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.category;
    displayMenu(selectedCategory);
  });
});
buttons.forEach(button => {
  button.addEventListener("click", function () {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.category;
    displayMenu(selectedCategory);
  });
});
displayMenu("breakfast");
buttons[0].classList.add("active");