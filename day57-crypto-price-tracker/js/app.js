// Crypto Price Tracker - Day 57
// Search and filter functionality

const searchInput = document.getElementById("searchInput");
const cryptoList = document.getElementById("cryptoList");
const filterBtns = document.querySelectorAll(".filter-btn");
const sortSelect = document.querySelector(".sort-select");

// Search functionality
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase().trim();
  const cards = cryptoList.querySelectorAll(".crypto-card");

  cards.forEach((card) => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const symbol = card.querySelector(".crypto-symbol").textContent.toLowerCase();

    if (name.includes(searchTerm) || symbol.includes(searchTerm)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// Filter functionality
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
    // Add active class to clicked button
    btn.classList.add("filter-btn--active");

    const filter = btn.textContent.toLowerCase();
    const cards = cryptoList.querySelectorAll(".crypto-card");

    cards.forEach((card) => {
      const priceChange = card.querySelector(".price-change");
      const changeText = priceChange.textContent;
      const isPositive = changeText.includes("+");

      if (filter === "all") {
        card.style.display = "block";
      } else if (filter === "gainers" && isPositive) {
        card.style.display = "block";
      } else if (filter === "losers" && !isPositive) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Sort functionality (placeholder - you can implement actual sorting logic)
sortSelect.addEventListener("change", (e) => {
  console.log("Sort by:", e.target.value);
  // Add sorting logic here based on selected option
  // You can sort by market cap, price, 24h change, or volume
});

// Simulate price updates (for demo purposes)
function simulatePriceUpdate() {
  const cards = cryptoList.querySelectorAll(".crypto-card");
  cards.forEach((card) => {
    const priceChange = card.querySelector(".price-change");
    const isPositive = Math.random() > 0.5;
    const change = (Math.random() * 5).toFixed(2);
    const sign = isPositive ? "+" : "-";

    priceChange.textContent = `${sign}${change}%`;
    priceChange.className = `price-change price-change--${
      isPositive ? "positive" : "negative"
    }`;
  });
}

// Update prices every 5 seconds (demo)
// setInterval(simulatePriceUpdate, 5000);

