// Maison DV shop script

var products = [
  { id: 1, name: "Classic Black Tee", price: 120, category: "Clothes", image: "images/tee.jpg" },
  { id: 2, name: "Wide Leg Denim Jeans", price: 240, category: "Clothes", image: "images/jeans.jpg" },
  { id: 3, name: "Black and Blue Print Hoodie", price: 320, category: "Clothes", image: "images/hoodie.jpg" },
  { id: 4, name: "Grey Chunky Sneakers", price: 450, category: "Sneakers", image: "images/grey-sneakers.jpg" },
  { id: 5, name: "Black and White Platform Sneakers", price: 380, category: "Sneakers", image: "images/platform-sneakers.jpg" },
  { id: 6, name: "Silver Retro Runners", price: 420, category: "Sneakers", image: "images/silver-runners.jpg" },
  { id: 7, name: "Navy Snapback Cap", price: 80, category: "Accessories", image: "images/cap.jpg" },
  { id: 8, name: "Black Leather Belt", price: 110, category: "Accessories", image: "images/belt.jpg" },
  { id: 9, name: "Floral Canvas Tote Bag", price: 95, category: "Accessories", image: "images/tote.jpg" },
  { id: 10, name: "Silver Bracelet", price: 150, category: "Accessories", image: "images/bracelet.jpg" },
  { id: 11, name: "Ladies Handbag Set", price: 280, category: "Accessories", image: "images/handbag-set.jpg" }
];

function getCart() {
  var data = localStorage.getItem("maisonCart");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function saveCart(cart) {
  localStorage.setItem("maisonCart", JSON.stringify(cart));
  updateCount();
}

function updateCount() {
  var cart = getCart();
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].qty;
  }
  var span = document.getElementById("cart-count");
  if (span) {
    span.innerHTML = total;
  }
}

function addToCart(id) {
  var cart = getCart();
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }
  if (found == false) {
    cart.push({ id: id, qty: 1 });
  }
  saveCart(cart);
  alert("Item added to cart");
}

function showProducts(category) {
  var box = document.getElementById("product-list");
  if (!box) {
    return;
  }
  var html = "";
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    if (category == "All" || p.category == category) {
      html += '<div class="card">';
      html += '<div class="pic"><img src="' + p.image + '" alt="' + p.name + '"></div>';
      html += '<h3>' + p.name + '</h3>';
      html += '<p class="cat">' + p.category + '</p>';
      html += '<p class="price">GH₵ ' + p.price + '</p>';
      html += '<button class="btn" onclick="addToCart(' + p.id + ')">Add to Cart</button>';
      html += '</div>';
    }
  }
  box.innerHTML = html;
}

function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
}

function showCart() {
  var area = document.getElementById("cart-area");
  if (!area) {
    return;
  }
  var cart = getCart();
  if (cart.length == 0) {
    area.innerHTML = '<div class="empty">Your cart is empty. <a href="index.html">Go shopping</a></div>';
    return;
  }
  var html = "<table><tr><th>Item</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr>";
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var p = findProduct(cart[i].id);
    var sub = p.price * cart[i].qty;
    total = total + sub;
    html += "<tr>";
    html += "<td>" + p.name + "</td>";
    html += "<td>GH₵ " + p.price + "</td>";
    html += '<td><button class="qty-btn" onclick="changeQty(' + p.id + ', -1)">-</button> ' + cart[i].qty + ' <button class="qty-btn" onclick="changeQty(' + p.id + ', 1)">+</button></td>';
    html += "<td>GH₵ " + sub + "</td>";
    html += '<td><button class="qty-btn" onclick="removeItem(' + p.id + ')">Remove</button></td>';
    html += "</tr>";
  }
  html += "</table>";
  html += '<p class="total">Total: <b>GH₵ ' + total + '</b></p>';
  html += '<div style="text-align:right"><button class="btn" onclick="checkout()">Checkout</button></div>';
  area.innerHTML = html;
}

function changeQty(id, change) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + change;
      if (cart[i].qty < 1) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart(cart);
  showCart();
}

function removeItem(id) {
  var cart = getCart();
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id != id) {
      newCart.push(cart[i]);
    }
  }
  saveCart(newCart);
  showCart();
}

function checkout() {
  alert("Thank you for shopping with Maison DV. We will contact you to confirm your order.");
  saveCart([]);
  showCart();
}

function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var error = document.getElementById("error");

  if (name == "" || email == "" || message == "") {
    error.innerHTML = "Please fill in all the fields.";
    return false;
  }
  if (email.indexOf("@") == -1) {
    error.innerHTML = "Please enter a valid email.";
    return false;
  }
  error.innerHTML = "";
  alert("Thanks " + name + ", your message has been sent.");
  document.getElementById("contact-form").reset();
  return false;
}

updateCount();
showProducts("All");
showCart();
