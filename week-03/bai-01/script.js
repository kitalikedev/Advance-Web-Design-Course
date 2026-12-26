var iphone = [
  {
    id: 1,
    name: "iPhone 16 Pro Max 256GB",
    code: "AP-IP16PM-256",
    price: "34.990.000",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121032-iphone-16-pro-max.png"
  },
  {
    id: 2,
    name: "iPhone 16 Pro 128GB",
    code: "AP-IP16P-128",
    price: "28.990.000",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121031-iphone-16-pro.png"
  },
  {
    id: 3,
    name: "iPhone 16 128GB",
    code: "AP-IP16-128",
    price: "22.990.000",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-16.png"
  },
  {
    id: 4,
    name: "iPhone 15 128GB",
    code: "AP-IP15-128",
    price: "19.490.000",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_hero.png"
  }
];

var samsung = [
  {
    id: 1,
    name: "Samsung Galaxy S24 Ultra 256GB",
    code: "SS-S24U-256",
    price: "29.990.000",
    image: "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-den-1.jpg"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24+ 256GB",
    code: "SS-S24P-256",
    price: "23.490.000",
    image: "https://cdn.tgdd.vn/Products/Images/42/307172/samsung-galaxy-s24-plus-vang-1.jpg"
  },
  {
    id: 3,
    name: "Samsung Galaxy Z Flip6 256GB",
    code: "SS-ZF6-256",
    price: "25.990.000",
    image: "https://cdn.tgdd.vn/Products/Images/42/320722/samsung-galaxy-z-flip6-mint-1.jpg"
  },
  {
    id: 4,
    name: "Samsung Galaxy A55 5G 128GB",
    code: "SS-A55-128",
    price: "9.990.000",
    image: "https://cdn.tgdd.vn/Products/Images/42/322096/samsung-galaxy-a55-5g-den-2.jpg"
  }
];

function buildProductCard(product) {
  var safeName = product.name.replace(/"/g, "&quot;");
  var card = '<div class="col-12 col-sm-6 col-lg-3 product-col">';
  card += '<div class="card product-card">';
  card +=
    '<img src="' +
    product.image +
    '" alt="' +
    safeName +
    '" class="card-img-top" referrerpolicy="no-referrer">';
  card += '<div class="card-body">';
  card += '<h5 class="card-title">' + product.name + "</h5>";
  card += '<p class="product-code">Mã: ' + product.code + "</p>";
  card += '<p class="product-price">' + product.price + " vnđ</p>";
  card +=
    '<button type="button" class="btn btn-primary btn-order" onclick="order(\'' +
    safeName +
    "')\">Đặt mua</button>";
  card += "</div>";
  card += "</div>";
  card += "</div>";
  return card;
}

function renderSection(containerId, headingText, items) {
  var container = document.getElementById(containerId);
  var html =
    '<div class="col-12"><h1 class="section-heading">' + headingText + "</h1></div>";

  if (items.length === 0) {
    html += '<div class="col-12"><p class="empty-message">Không tìm thấy sản phẩm phù hợp.</p></div>';
  } else {
    for (var i = 0; i < items.length; i++) {
      html += buildProductCard(items[i]);
    }
  }

  container.innerHTML = html;
}

function listProducts() {
  renderSection("iphone", "IPHONE", iphone);
  renderSection("samsung", "SAMSUNG", samsung);
}

function searchProducts(event) {
  event.preventDefault();
  var keyword = document.getElementById("searchInput").value.trim().toLowerCase();

  var filteredIphone = iphone.filter(function (item) {
    return (
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword)
    );
  });

  var filteredSamsung = samsung.filter(function (item) {
    return (
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword)
    );
  });

  renderSection("iphone", "IPHONE", filteredIphone);
  renderSection("samsung", "SAMSUNG", filteredSamsung);
  return false;
}

function order(productName) {
  var message = productName
    ? "Thank you for your order: " + productName
    : "Thank you for your order!";
  alert(message);
}
