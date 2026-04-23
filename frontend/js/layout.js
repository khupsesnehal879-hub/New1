// Load components dynamically
async function loadComponent(id, file) {
  const res = await fetch(file);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

// Handle dynamic Login/Logout/Admin/Orders UI
function handleAuthUI() {
  const user = JSON.parse(localStorage.getItem("user"));

  const loginLink = document.getElementById("login-link");
  const logoutLink = document.getElementById("logout-link");
  const adminLink = document.getElementById("admin-link");
  const ordersLink = document.getElementById("orders-link");

  if (user) {
    if (loginLink) loginLink.style.display = "none";
    if (logoutLink) logoutLink.style.display = "inline";
    if (ordersLink) ordersLink.style.display = "inline";

    logoutLink.onclick = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("cart");
      window.location.href = "login.html";
    };

    if (user.role === "admin" && adminLink) {
      adminLink.style.display = "inline";
    }
  }
}

// Update cart count dynamically
function updateCartCountUI() {
  const user = JSON.parse(localStorage.getItem("user"));
  const cartKey = user?.id ? `cart_${user.id}` : "cart_guest";
  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const el = document.getElementById("cart-count");
  if (el) el.innerText = count;
}

// Hover effects + current page highlight
function initNavEffects() {
  const navLinks = document.querySelectorAll(".nav-links .nav-link");
  navLinks.forEach(link => {
    if (link.href.includes("cart.html")) return;

    const originalStyle = link.getAttribute("style") || "";
    link.addEventListener("mouseenter", function () {
      this.style.color = "#2e7d32";
      this.style.background = "#f0f9f1";
      this.style.transform = "translateY(-2px)";
      this.style.boxShadow = "0 4px 8px rgba(46,125,50,0.1)";
    });
    link.addEventListener("mouseleave", function () {
      this.style.cssText = originalStyle;
    });
  });

  const cartBtn = document.querySelector('a[href="cart.html"]');
  if (cartBtn) {
    const cartOriginalStyle = cartBtn.getAttribute("style") || "";
    cartBtn.addEventListener("mouseenter", function () {
      this.style.background = "linear-gradient(135deg, #1b5e20, #2e7d32)";
      this.style.transform = "translateY(-3px)";
      this.style.boxShadow = "0 8px 20px rgba(46,125,50,0.3)";
    });
    cartBtn.addEventListener("mouseleave", function () {
      this.style.cssText = cartOriginalStyle;
    });
  }

  // Highlight current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage && !link.href.includes("cart.html")) {
      link.style.color = "#2e7d32";
      link.style.background = "#e8f5e9";
      link.style.fontWeight = "600";
    }
  });
}

// Initialize all
document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("navbar", "components/navbar.html");
  await loadComponent("footer", "components/footer.html");

  handleAuthUI();
  updateCartCountUI();
  initNavEffects();
});