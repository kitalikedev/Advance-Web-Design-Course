var id = 0;

function add() {
    var pname = frm.pname.value.trim();
    var qty = frm.qty.value.trim();
    var price = frm.pri.value.trim();

    if (pname === "" || qty === "" || price === "" || isNaN(qty) || isNaN(price)) {
        alert("Vui long nhap day du ten, so luong va gia hop le!");
        return;
    }

    id++;
    var sub = qty * price;
    var row = "<tr>";
    row += "<td>" + id + "</td>";
    row += "<td>" + pname + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + price + "</td>";
    row += "<td>" + sub + "</td>";
    row += "</tr>";

    var total = document.getElementById('total').innerHTML;
    total = parseInt(total) + parseInt(sub);

    var row_total = "<tr>";
    row_total += "<td>Total</td>";
    row_total += "<td></td>";
    row_total += "<td></td>";
    row_total += "<td></td>";
    row_total += "<td id='total'>" + total + "</td>";
    row_total += "</tr>";

    document.getElementById('thead').innerHTML += row;
    document.getElementById('tbody').innerHTML = row_total;
}

function cancel() {
    frm.pname.value = "";
    frm.qty.value = "";
    frm.pri.value = "";
}
