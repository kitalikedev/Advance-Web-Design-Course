const tabButtons = document.querySelectorAll(".tab-btn");
const productCards = document.querySelectorAll(".product-card");
const emptyState = document.getElementById("emptyState");
const viewAllBtn = document.getElementById("viewAllBtn");
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
const toastEl = document.getElementById("toast");

let cartCount = 0;
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

function filterProducts(category) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  let visibleCount = 0;
  productCards.forEach((card) => {
    const match = category === "All" || card.dataset.category === category;
    card.classList.toggle("hidden", !match);
    if (match) visibleCount += 1;
  });

  emptyState.classList.toggle("hidden", visibleCount > 0);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterProducts(btn.dataset.category);
  });
});

viewAllBtn.addEventListener("click", () => {
  filterProducts("All");
  showToast("Showing all women's products");
});

addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount += 1;
    const productName = btn.dataset.product;
    showToast(`Added "${productName}" to cart (${cartCount})`);
  });
});
