// Products Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
 
});

async function loadProducts(limit=null) {
  const grid = document.getElementById("product-grid");
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const emptyState = document.getElementById("empty-state");
  
  // Show loading, hide others
  loadingState.style.display = 'block';
  errorState.style.display = 'none';
  emptyState.style.display = 'none';
  grid.innerHTML = '';

  try {
    const res = await fetch("http://localhost:5000/api/products");
    
    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    const products = await res.json();

// 🔥 Homepage आहे का ते check करा
const isHomePage =
  window.location.pathname.includes("index.html") ||
  window.location.pathname === "/" ||
  window.location.pathname.endsWith("/");

// Homepage → 3 products | Products page → all products
const displayList = isHomePage ? products.slice(0, limit) : products;

    
    // Hide loading
    loadingState.style.display = 'none';
    
    if (!products || products.length === 0) {
      emptyState.style.display = 'block';
      updateProductCount(0);
      return;
    }

displayProducts(displayList);
updateProductCount(displayList.length);


  } catch (err) {
    console.error('Error loading products:', err);
    loadingState.style.display = 'none';
    errorState.style.display = 'block';
  }
}

function displayProducts(products) {
  const grid = document.getElementById("product-grid");
  
  grid.innerHTML = products.map(product => createProductCard(product)).join("");
  
  // Update cart count
  updateCartCount();
}

function createProductCard(product) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;
  
  const rating = product.rating || 4.5;
  const reviews = product.reviews || Math.floor(Math.random() * 100) + 10;
  
  return `
    <div class="product-card" data-category="${product.category || 'general'}">
      <!-- Product Image -->
      <div class="product-image">
        ${hasDiscount ? `<div class="product-badge">${discountPercent}% OFF</div>` : ''}
        <img src="http://localhost:5000/images/${product.image || 'default-product.jpg'}"
     alt="${product.name}"
     onerror="this.src='http://localhost:5000/images/default-product.jpg'">

      
      <!-- Product Info -->
      <div class="product-info">
        <div class="product-category">${product.category || 'Organic Product'}</div>
        
        <h3>
          <a href="product-details.html?id=${product.id}">${product.name}</a>
        </h3>
        
        <p class="product-description">
          ${product.description || 'Premium organic product for sustainable farming practices.'}
        </p>
        
        <!-- Rating -->
        <div class="product-meta">
          <div class="product-rating">
            ${generateStarRating(rating)}
            <span style="color: #666; margin-left: 5px;">${rating.toFixed(1)}</span>
          </div>
          <span>${reviews} reviews</span>
        </div>
        
        <!-- Price -->
        <div class="product-price">
          ₹${product.price}
          ${hasDiscount ? `
            <span class="original-price">₹${product.originalPrice}</span>
            <span class="discount-badge">Save ${discountPercent}%</span>
          ` : ''}
        </div>
        
        <!-- Actions -->
        <div class="product-actions">
          <a href="product-details.html?id=${product.id}" class="view-details-btn">
            <i class="fas fa-eye"></i> View Details
          </a>
          <button class="add-to-cart-btn" 
                  onclick="addProductToCart(event, ${JSON.stringify(product)})"
                  ${product.stock <= 0 ? 'disabled' : ''}>
            <i class="fas fa-shopping-cart"></i>
            ${product.stock <= 0 ? 'Out of Stock' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function generateStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let starsHtml = '';
  
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      starsHtml += '<i class="fas fa-star"></i>';
    } else if (i === fullStars + 1 && hasHalfStar) {
      starsHtml += '<i class="fas fa-star-half-alt"></i>';
    } else {
      starsHtml += '<i class="far fa-star"></i>';
    }
  }
  
  return starsHtml;
}

function addProductToCart(event, product) {
  event.preventDefault();
  event.stopPropagation();
  
  // Check stock
  if (product.stock <= 0) {
    alert('This product is currently out of stock.');
    return;
  }
  
  // Add to cart using function from cart.js
  addToCart({
    ...product,
    quantity: 1
  });
  
  // Show success feedback
  const button = event.target.closest('.add-to-cart-btn');
  const originalHTML = button.innerHTML;
  
  button.innerHTML = '<i class="fas fa-check"></i> Added!';
  button.style.background = '#4CAF50';
  button.style.color = 'white';
  button.style.borderColor = '#4CAF50';
  
  setTimeout(() => {
    button.innerHTML = originalHTML;
    button.style.background = '';
    button.style.color = '';
    button.style.borderColor = '';
  }, 2000);
}

function filterByCategory(category) {
  event.preventDefault();
  // In a real app, this would filter products
  alert(`Filtering by ${category} - This feature would filter products in a real application.`);
}

function updateProductCount(count) {
  const countElement = document.getElementById('total-products');
  if (countElement) {
    countElement.textContent = count;
  }
}

// Update cart count from cart.js
function updateCartCount() {
  if (typeof updateCartBadge === 'function') {
    updateCartBadge();
  }
}

// Initialize
loadProducts();