// Backend API URL
const API = "http://localhost:5000/api/admin/dashboard";

// Page Load
document.addEventListener("DOMContentLoaded", () => {
  loadDashboard();
  loadAdminName();
});

// Admin Name
function loadAdminName() {
  const adminName = localStorage.getItem("adminName") || "Admin";
  document.getElementById("adminName").innerText = adminName;
}

// Logout
function logout(){

localStorage.removeItem("adminToken");
localStorage.removeItem("adminName");

window.location.href="adminlogin.html";

}
// Load Dashboard Data
async function loadDashboard() {

  try {

    const res = await fetch(API);
    const data = await res.json();

    console.log(data); // DEBUG

    // Dashboard Cards
    document.getElementById("totalUsers").innerText = data.totalUsers;
    document.getElementById("totalProducts").innerText = data.totalProducts;
    document.getElementById("totalOrders").innerText = data.totalOrders;
    document.getElementById("totalSales").innerText = "₹" + data.totalSales;

    // Orders Table
    let orderHTML = "";

    data.orders.forEach(o => {

      orderHTML += `
      <tr>
        <td>${o.user}</td>
        <td>₹${o.total_price}</td>
        <td>${o.status}</td>
        <td>${o.payment_method}</td>

        <td>
          <button onclick="markDelivered(${o.id})">
            Mark Delivered
          </button>
        </td>
      </tr>
      `;

    });

    document.getElementById("ordersTable").innerHTML = orderHTML;

    // Product Table
    let productHTML = "";

    data.products.forEach(p => {

      productHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.stock}</td>
        <td>${p.sold}</td>
        <td>${p.remaining}</td>
      </tr>
      `;

    });

    document.getElementById("productTable").innerHTML = productHTML;

  } catch (err) {

    console.error(err);
    alert("Dashboard load error");

  }

}

// Mark Delivered
function markDelivered(orderId){

fetch("http://localhost:5000/api/admin/deliver/" + orderId,{
method:"PUT"
})
.then(res=>res.json())
.then(data=>{
alert("Order Delivered");
location.reload();
});
}

