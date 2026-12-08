const navLinks = document.querySelectorAll(".nav-link");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");
const cardCartButtons = document.querySelectorAll(".card-cart-btn");
const cartToggleBtn = document.getElementById("cartToggleBtn");
const cartDropdown = document.getElementById("cartDropdown");
const cartBadge = document.getElementById("cartBadge");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const toastEl = document.getElementById("toast");

const cart = [];
let toastTimer = null;

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalItems;
  cartBadge.classList.toggle("hidden", totalItems === 0);

  if (cart.length === 0) {
    cartList.innerHTML = '<li class="cart-empty">Chưa có sản phẩm nào.</li>';
  } else {
    cartList.innerHTML = cart
      .map((item) => `<li>${item.name} x${item.qty} — ${item.price * item.qty}₫</li>`)
      .join("");
  }

  cartTotal.textContent = `Tổng: ${totalPrice}₫`;
}

function filterByKeyword(keyword) {
  const query = normalizeText(keyword.trim());
  let visibleCount = 0;

  productCards.forEach((card) => {
    const name = normalizeText(card.dataset.name);
    const match = name.includes(query);
    card.classList.toggle("hidden", !match);
    if (match) visibleCount += 1;
  });

  noResults.classList.toggle("hidden", visibleCount > 0);
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterByKeyword(searchInput.value);
});

searchInput.addEventListener("input", () => {
  filterByKeyword(searchInput.value);
});

cardCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);

    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    renderCart();
    showToast(`Đã thêm "${name}" vào giỏ hàng`);
  });
});

cartToggleBtn.addEventListener("click", () => {
  cartDropdown.classList.toggle("hidden");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".cart-wrap")) {
    cartDropdown.classList.add("hidden");
  }
});
