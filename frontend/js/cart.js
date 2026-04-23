// Get current user cart key
function getCartKey() {
  const user = JSON.parse(localStorage.getItem("user"));
  return user && user.id ? `cart_${user.id}` : "cart_guest";
}



// Load cart using user-specific key
let cart = JSON.parse(localStorage.getItem(getCartKey())) || [];


if(cart.length === 0){
document.getElementById("cart-items").innerHTML = "Cart is empty";
}

function saveCart() {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.innerText = count;
}

/* Add to cart */
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();

showCartQuantity(product.id);
  alert("✅ Product added to cart");
}

/* Quantity controls */
function increaseQty(id) {
  const item = cart.find(p => p.id === id);
  if (item) item.quantity++;

  saveCart();
  renderCart();
showCartQuantity(id);
  updateCartCount();
}

function decreaseQty(id) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  renderCart();

showCartQuantity(id);
updateCartCount();
}


function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
  renderCart();
}

// Update count on load
updateCartCount();