const breakfastButton = document.querySelector("#breakfast-btn");
const lunchButton = document.querySelector("#lunch-btn");
const brunchButton = document.querySelector("#brunch-btn");
const dinnerButton = document.querySelector("#dinner-btn");
const happyHourButton = document.querySelector("#happyhour-btn");
const drinksButton = document.querySelector("#drinks-btn");

const menuTitle = document.querySelector("#menu-title");
const menuDisplay = document.querySelector("#menu-display");

function updateMenu(title, items) {
  menuTitle.textContent = title;
  menuDisplay.innerHTML = items;
}

const breakfastItems = `
  <div class="menu-card">
    <h3>Pancake Stack</h3>
    <p>Fluffy pancakes served with syrup and fresh berries.</p>
    <span class="price">$8.99</span>
  </div>
  <div class="menu-card">
    <h3>Eggs & Bacon</h3>
    <p>Scrambled eggs, crispy bacon, and buttered toast.</p>
    <span class="price">$9.49</span>
  </div>
  <div class="menu-card">
    <h3>French Toast</h3>
    <p>Golden toast with cinnamon sugar and powdered topping.</p>
    <span class="price">$7.99</span>
  </div>
`;

const lunchItems = `
  <div class="menu-card">
    <h3>Classic Burger</h3>
    <p>Juicy beef patty with lettuce, tomato, and fries.</p>
    <span class="price">$12.99</span>
  </div>
  <div class="menu-card">
    <h3>Chicken Caesar Wrap</h3>
    <p>Grilled chicken, romaine, parmesan, and Caesar dressing.</p>
    <span class="price">$10.99</span>
  </div>
  <div class="menu-card">
    <h3>Garden Salad</h3>
    <p>Fresh greens, cucumbers, tomatoes, and house vinaigrette.</p>
    <span class="price">$8.49</span>
  </div>
`;

const brunchItems = `
  <div class="menu-card">
    <h3>Avocado Toast</h3>
    <p>Toasted sourdough topped with avocado and poached eggs.</p>
    <span class="price">$11.49</span>
  </div>
  <div class="menu-card">
    <h3>Brunch Platter</h3>
    <p>Waffles, eggs, sausage, and seasonal fruit.</p>
    <span class="price">$13.99</span>
  </div>
  <div class="menu-card">
    <h3>Breakfast Burrito</h3>
    <p>Loaded with eggs, cheese, peppers, and potatoes.</p>
    <span class="price">$10.49</span>
  </div>
`;

const dinnerItems = `
  <div class="menu-card">
    <h3>Grilled Salmon</h3>
    <p>Served with garlic mashed potatoes and vegetables.</p>
    <span class="price">$18.99</span>
  </div>
  <div class="menu-card">
    <h3>Steak Plate</h3>
    <p>Tender steak cooked to order with rice and asparagus.</p>
    <span class="price">$22.99</span>
  </div>
  <div class="menu-card">
    <h3>Pasta Primavera</h3>
    <p>Pasta tossed with fresh vegetables in a light cream sauce.</p>
    <span class="price">$15.99</span>
  </div>
`;

const happyHourItems = `
  <div class="menu-card">
    <h3>Mini Sliders</h3>
    <p>Three cheeseburger sliders with special sauce.</p>
    <span class="price">$6.99</span>
  </div>
  <div class="menu-card">
    <h3>Mozzarella Sticks</h3>
    <p>Crispy golden sticks served with marinara sauce.</p>
    <span class="price">$5.99</span>
  </div>
  <div class="menu-card">
    <h3>Loaded Nachos</h3>
    <p>Tortilla chips topped with cheese, jalapeños, and salsa.</p>
    <span class="price">$7.49</span>
  </div>
`;

const drinksItems = `
  <div class="menu-card">
    <h3>Tropical Smoothie</h3>
    <p>A refreshing blend of mango, pineapple, and orange.</p>
    <span class="price">$4.99</span>
  </div>
  <div class="menu-card">
    <h3>Iced Coffee</h3>
    <p>Chilled coffee with cream and sweet flavor options.</p>
    <span class="price">$3.99</span>
  </div>
  <div class="menu-card">
    <h3>Berry Lemonade</h3>
    <p>Fresh lemonade mixed with strawberry and blueberry flavors.</p>
    <span class="price">$4.49</span>
  </div>
`;

breakfastButton.addEventListener("click", function () {
  updateMenu("Breakfast Menu", breakfastItems);
});

lunchButton.addEventListener("click", function () {
  updateMenu("Lunch Menu", lunchItems);
});

brunchButton.addEventListener("click", function () {
  updateMenu("Brunch Menu", brunchItems);
});

dinnerButton.addEventListener("click", function () {
  updateMenu("Dinner Menu", dinnerItems);
});

happyHourButton.addEventListener("click", function () {
  updateMenu("Happy Hour Menu", happyHourItems);
});

drinksButton.addEventListener("click", function () {
  updateMenu("Drinks Menu", drinksItems);
});