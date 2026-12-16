document.addEventListener("DOMContentLoaded", function () {
  const cart = [];
  const cartCountBadge = document.getElementById("cartCountBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const toastEl = document.getElementById("cartToast");
  const toastMessage = document.getElementById("toastMessage");
  const cartToast = bootstrap.Toast.getOrCreateInstance(toastEl);

  // Update active class on navbar links when clicked
  const navLinks = document.querySelectorAll(".custom-navbar .nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
      });
      link.classList.add("active");
    });
  });

  // Render Cart Modal items & calculate total
  function renderCart() {
    cartCountBadge.textContent = cart.length;
    cartItemsList.innerHTML = "";

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
      cartTotal.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cart.forEach(function (item) {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span class="fw-semibold">RM ${item.price.toFixed(2)}</span>`;
      cartItemsList.appendChild(li);
    });

    cartTotal.textContent = `RM ${total.toFixed(2)}`;
  }

  // Handle "Add to Cart" button clicks
  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  addButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-name");
      const price = parseFloat(btn.getAttribute("data-price"));

      cart.push({ name: name, price: price });
      renderCart();

      toastMessage.textContent = `${name} (RM ${price.toFixed(2)}) added to your cart!`;
      cartToast.show();
    });
  });

  // Handle "Clear Cart" button
  const clearCartBtn = document.getElementById("clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function () {
      cart.length = 0;
      renderCart();
    });
  }
});