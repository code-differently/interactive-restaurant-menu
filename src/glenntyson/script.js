const menu = [
  { title: "Shaky Pancakes", category: "breakfast", price: "$8.99", img: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Waffles", category: "breakfast", price: "$9.49", img: "https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Burger Rats", category: "lunch", price: "$12.99", img: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Chicken Tenders", category: "lunch", price: "$10.99", img: "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "French Toast", category: "brunch", price: "$10.99", img: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Steak", category: "dinner", price: "$22.99", img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Salty Salmon", category: "dinner", price: "$19.99", img: "https://images.pexels.com/photos/3296279/pexels-photo-3296279.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Cannon Nachos", category: "happy", price: "$7.99", img: "https://images.pexels.com/photos/4958641/pexels-photo-4958641.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { title: "Rocking Smoothie", category: "drinks", price: "$5.99", img: "https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=800" }
];

const container = document.getElementById("menu");
const music = document.getElementById("bgMusic");
const drink = document.getElementById("drinkSound");
const coin = document.getElementById("coinSound");
const cannon = document.getElementById("cannonSound");
const bell = document.getElementById("bellSound");
const cursor = document.getElementById("pirateCursor");

const introScreen = document.getElementById("introScreen");
const enterSiteBtn = document.getElementById("enterSiteBtn");
const grogToggle = document.getElementById("grogToggle");
const musicToggle = document.getElementById("musicToggle");
const treasureChest = document.getElementById("treasureChest");
const navLinks = document.querySelectorAll(".nav-link");

document.body.classList.add("js-cursor");

/* MENU */
function showMenu(list) {
  if (!container) return;

  container.innerHTML = "";

  list.forEach(item => {
    container.innerHTML += `
      <div class="menu-item">
        <img
          src="${item.img}"
          alt="${item.title}"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/800x500?text=Shipwreck+Shack'"
        >
        <h3>${item.title}</h3>
        <p>${item.price}</p>
      </div>
    `;
  });
}

navLinks.forEach(btn => {
  btn.addEventListener("click", () => {
    navLinks.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const page = btn.dataset.page;
    const filtered = page === "index"
      ? menu
      : menu.filter(item => item.category === page);

    showMenu(filtered);
  });
});

/* INTRO */
if (enterSiteBtn && introScreen) {
  enterSiteBtn.addEventListener("click", () => {
    introScreen.classList.add("hide");

    if (music) {
      music.play().catch(() => {});
    }

    if (bell) {
      bell.currentTime = 0;
      bell.play().catch(() => {});
    }

    if (musicToggle) {
      musicToggle.textContent = music && !music.paused ? "🔇 Pause Music" : "🎵 Music";
    }
  });
}

/* MUSIC TOGGLE FIX */
if (musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (!music) return;

    if (music.paused) {
      music.play().then(() => {
        musicToggle.textContent = "🔇 Pause Music";
      }).catch(() => {});
    } else {
      music.pause();
      musicToggle.textContent = "🎵 Music";
    }
  });
}

/* GROG */
if (grogToggle) {
  grogToggle.addEventListener("click", () => {
    document.body.classList.toggle("grog");

    if (drink) {
      drink.currentTime = 0;
      drink.play().catch(() => {});
    }

    if (cannon && document.body.classList.contains("grog")) {
      cannon.currentTime = 0;
      cannon.play().catch(() => {});
    }
  });
}

/* CURSOR */
if (cursor) {
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let tx = x;
  let ty = y;

  document.addEventListener("mousemove", e => {
    tx = e.clientX;
    ty = e.clientY;
  });

  function animateCursor() {
    x += (tx - x) * 0.2;
    y += (ty - y) * 0.2;

    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

/* TREASURE */
if (treasureChest) {
  treasureChest.addEventListener("click", () => {
    if (coin) {
      coin.currentTime = 0;
      coin.play().catch(() => {});
    }

    if (bell) {
      bell.currentTime = 0;
      bell.play().catch(() => {});
    }
  });
}

showMenu(menu);