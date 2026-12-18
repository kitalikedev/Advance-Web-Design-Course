// Lưới 5 hàng x 10 cột ô vuông vàng
var yellowGrid = document.getElementById("yellow-grid");
var yellowHtml = "";

for (var i = 0; i < 5; i++) {
  for (var j = 0; j < 10; j++) {
    yellowHtml += "<div class='square'></div>";
  }
  yellowHtml += "<div class='clear'></div>";
}

yellowGrid.innerHTML = yellowHtml;

// Lưới 4 hàng x 4 cột ô vuông đỏ
var redGrid = document.getElementById("red-grid");
var redHtml = "";

for (let i = 1; i <= 4; i++) {
  for (let j = 1; j <= 4; j++) {
    redHtml += '<div class="hinhvuong"></div>';
  }
  redHtml += "<br>";
}

redGrid.innerHTML = redHtml;
