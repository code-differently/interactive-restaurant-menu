const buttons = document.querySelectorAll(".menu-btn");
const menuTitle = document.querySelector("#menu-title");
const menuDisplay = document.querySelector("#menu-display");
const menuMessage = document.querySelector("#menu-message");

const menuData = {
	breakfast: [
		{
			name: "Citrus Ricotta Toast",
			description: "Charred sourdough with whipped ricotta, orange blossom honey, and pistachio.",
			price: "$11",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Harbor Skillet",
			description: "Roasted fingerlings, soft eggs, smoked tomato butter, and herbs.",
			price: "$14",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Sea Salt Oatmeal",
			description: "Steel-cut oats with grilled pear, toasted almond, and brown sugar cream.",
			price: "$9",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		}
	],
	lunch: [
		{
			name: "Coal-Grilled Market Burger",
			description: "Dry-aged beef, onion jam, provolone, and sea-salt fries.",
			price: "$17",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Cedar Chicken Flatbread",
			description: "Fire-roasted chicken, basil crema, blistered tomato, and arugula.",
			price: "$15",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Garden Coast Bowl",
			description: "Farro, roasted squash, fennel slaw, citrus vinaigrette, and herbs.",
			price: "$13",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		}
	],
	brunch: [
		{
			name: "Lemon Souffle Pancakes",
			description: "Cloud-soft pancakes with mascarpone cream and macerated berries.",
			price: "$15",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Smoked Salmon Hash",
			description: "Crisp potatoes, fennel, dill crema, poached eggs, and preserved lemon.",
			price: "$18",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Spiced Tomato Shakshuka",
			description: "Baked eggs in smoky pepper sauce with feta and grilled bread.",
			price: "$14",
			badge: "Spicy",
			badgeClass: "badge-spicy"
		}
	],
	dinner: [
		{
			name: "Oak-Fired Salmon",
			description: "Crisp-skinned salmon with saffron rice, charred broccolini, and herb oil.",
			price: "$27",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Midnight Braised Short Rib",
			description: "Slow-braised rib over whipped potatoes with roasted shallot jus.",
			price: "$31",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Ember Cauliflower Steak",
			description: "Tahini glaze, ancient grains, blistered greens, and toasted seeds.",
			price: "$24",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		}
	],
	happyHour: [
		{
			name: "Tide Sliders",
			description: "Two wagyu sliders with sharp cheddar and pickled shallots.",
			price: "$10",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Crispy Calamari Ribbons",
			description: "Lemon aioli, sea salt, and charred pepper relish.",
			price: "$11",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Blistered Shishitos",
			description: "Flash-fried peppers finished with lime salt and smoked sesame.",
			price: "$8",
			badge: "Spicy",
			badgeClass: "badge-spicy"
		}
	],
	drinks: [
		{
			name: "Cinder Spritz",
			description: "Blood orange, sparkling wine, and rosemary bitters.",
			price: "$13",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Salted Vanilla Cold Brew",
			description: "Velvet cold brew with vanilla bean cream and sea salt foam.",
			price: "$7",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Minted Cucumber Fizz",
			description: "Cucumber, lime, mint, and tonic over crushed ice.",
			price: "$6",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		}
	],
	desserts: [
		{
			name: "Burnt Honey Cheesecake",
			description: "Silky cheesecake with sea-salt caramel and citrus crumb.",
			price: "$10",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Dark Cocoa Torte",
			description: "Chocolate torte with espresso cream and candied orange.",
			price: "$11",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		},
		{
			name: "Roasted Peach Sundae",
			description: "Vanilla gelato, oat crumble, and warm peach compote.",
			price: "$9",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		}
	],
	kidsMenu: [
		{
			name: "Little Captain Grilled Cheese",
			description: "Melted cheddar on buttery toast with a side of fruit.",
			price: "$8",
			badge: "Popular",
			badgeClass: "badge-popular"
		},
		{
			name: "Mini Marinara Twirls",
			description: "Tender pasta spirals with slow-cooked tomato sauce and parmesan.",
			price: "$8",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		},
		{
			name: "Crispy Chicken Bites",
			description: "Golden chicken bites with roasted potatoes and honey mustard.",
			price: "$9",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		}
	],
	seasonalSpecials: [
		{
			name: "Spring Pea Risotto",
			description: "Creamy risotto with sweet peas, lemon zest, and shaved pecorino.",
			price: "$22",
			badge: "Vegetarian",
			badgeClass: "badge-vegetarian"
		},
		{
			name: "Charred Shrimp Skewers",
			description: "Paprika shrimp with grilled pineapple and chili-lime glaze.",
			price: "$19",
			badge: "Spicy",
			badgeClass: "badge-spicy"
		},
		{
			name: "Firelight Lamb Chops",
			description: "Herb-marinated lamb with minted yogurt and roasted carrots.",
			price: "$34",
			badge: "Chef's Choice",
			badgeClass: "badge-chefs-choice"
		}
	]
};

const categoryTitles = {
	breakfast: "Breakfast Menu",
	lunch: "Lunch Menu",
	brunch: "Weekend Brunch Menu",
	dinner: "Dinner Menu",
	happyHour: "Happy Hour Menu",
	drinks: "Drinks Menu",
	desserts: "Desserts Menu",
	kidsMenu: "Kids Menu",
	seasonalSpecials: "Seasonal Specials"
};

const categoryMessages = {
	brunch: "Available Saturdays and Sundays only.",
	seasonalSpecials: "These limited-run plates change with the market and the tide."
};

function displayMenu(category) {
	menuDisplay.innerHTML = "";

	menuTitle.textContent = categoryTitles[category];
	menuMessage.textContent = categoryMessages[category] || "";

	menuData[category].forEach(item => {
		const menuItem = document.createElement("div");
		menuItem.classList.add("menu-item");

		menuItem.innerHTML = `
			<div class="menu-item-header">
				<h3>${item.name}</h3>
				${item.badge ? `<span class="badge ${item.badgeClass}">${item.badge}</span>` : ""}
			</div>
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
