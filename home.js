if (localStorage.getItem("loggedIn") !== "true" || localStorage.getItem("role") !== "user") {
  window.location.href = "login.html";
}

const logoutBtn = document.getElementById("logoutBtn");
const productList = document.getElementById("productList");

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("role");
  window.location.href = "login.html";
});

const products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts() {
  productList.innerHTML = "";
  if (products.length === 0) {
    productList.innerHTML = "<p>Chưa có sản phẩm nào!</p>";
    return;
  }

  products.forEach((p, index) => {
    productList.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Giá: ${p.price.toLocaleString()}₫</p>
        <p>${p.description}</p>
        <button class="addCartBtn" onclick="addToCart(${index})"><i class="fas fa-shopping-cart"></i> Thêm vào giỏ</button>
      </div>
    `;
  });

  productList.innerHTML += `
    <div class="cart-container">
      <h3>🛍️ Giỏ hàng của bạn</h3>
      <div id="cartList"></div>
      <p><strong>Tổng tiền:</strong> <span id="totalPrice">0</span>₫</p>
      <button id="checkoutBtn">Thanh toán</button>
    </div>
  `;

  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cartList");
  const totalPriceEl = document.getElementById("totalPrice");
  let total = 0;

  if (cart.length === 0) {
    cartList.innerHTML = "<p>Giỏ hàng trống</p>";
  } else {
    cartList.innerHTML = "";
    cart.forEach((item, i) => {
      total += item.price * item.qty;
      cartList.innerHTML += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-info">
            <h4>${item.name}</h4>
            <p>Giá: ${item.price.toLocaleString()}₫</p>
            <p>Số lượng: ${item.qty}</p>
            <p><strong>Tạm tính:</strong> ${(item.price * item.qty).toLocaleString()}₫</p>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${i})">-</button>
        </div>
      `;
    });
  }

  totalPriceEl.textContent = total.toLocaleString();
}

window.addToCart = (index) => {
  const product = products[index];
  const exist = cart.find(item => item.name === product.name);

  if (exist) {
    exist.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
};

window.removeFromCart = (i) => {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
};

window.addEventListener("click", (e) => {
  if (e.target && e.target.id === "checkoutBtn") {
    if (cart.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }
    alert("Thanh toán thành công!");
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
  }
});

renderProducts();
