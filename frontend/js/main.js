document.addEventListener("DOMContentLoaded", async () => {
  const productGrid = document.getElementById("product-grid");

  const res = await fetch("http://localhost:5000/api/products");
  const products = await res.json();

  productGrid.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="images/${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick='addToCart(${JSON.stringify(p)})'>
        Add to Cart
      </button>
    </div>
  `).join("");

  updateCartCount();
});
