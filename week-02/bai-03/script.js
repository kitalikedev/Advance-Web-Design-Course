var grid = document.getElementById("grid");
var html = "";

for (var i = 0; i <= 5; i++) {
  for (var j = 0; j <= 10; j++) {
    if (i % 2 === 0) {
      html += "<div class='square1'></div>";
    } else {
      html += "<div class='square2'></div>";
    }
  }
  html += "<div class='clear'></div>";
}

grid.innerHTML = html;
