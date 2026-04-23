// Order Success Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Load order details from localStorage or generate mock data
  loadOrderDetails();
  loadOrderItems();
});

function loadOrderDetails() {
  try {
    // Try to get order details from localStorage
    const lastOrder = localStorage.getItem('lastOrder');
    
    if (lastOrder) {
      const order = JSON.parse(lastOrder);
      
      // Update order details
      document.getElementById('order-number').textContent = 
        order.orderId.replace('ORD-', '') || Math.floor(Math.random() * 10000);
      document.getElementById('totalAmount').textContent = `₹${order.total.toFixed(2)}`;
      document.getElementById('orderId').textContent = `#${order.orderId}`;
      
      // Remove from localStorage after displaying
      localStorage.removeItem('lastOrder');

document.addEventListener("DOMContentLoaded", function(){

// cart clear kara
localStorage.removeItem(getCartKey());

});

    } else {
      // Generate mock data if no order found
      document.getElementById('order-number').textContent = 
        Math.floor(Math.random() * 10000);
      document.getElementById('totalAmount').textContent = '₹0.00';
      document.getElementById('orderId').textContent = '#ORD-' + 
        document.getElementById('order-number').textContent;
    }
    
    // Set current date
    const now = new Date();
    document.getElementById('orderDate').textContent = 
      now.toLocaleDateString('en-IN', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
  } catch (error) {
    console.error('Error loading order details:', error);
    // Set default values
    document.getElementById('order-number').textContent = '0000';
    document.getElementById('totalAmount').textContent = '₹0.00';
    document.getElementById('orderDate').textContent = 'Today';
  }
}

function loadOrderItems() {
  const container = document.getElementById('order-items-preview');
  
  // Try to get cart from localStorage
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  if (cart.length === 0) {
    // Show sample items if cart is empty
    const sampleItems = [
      { name: 'Organic Fertilizer', price: 249, quantity: 2 },
      { name: 'Natural Pesticide', price: 199, quantity: 1 },
      { name: 'Farm Seeds Pack', price: 399, quantity: 1 }
    ];
    
    displayItems(container, sampleItems);
  } else {
    displayItems(container, cart);
  }
}

function displayItems(container, items) {
  let total = 0;
  let itemsHtml = '';
  
  items.forEach(item => {
    const itemTotal = (item.price || 0) * (item.quantity || 1);
    total += itemTotal;
    
    itemsHtml += `
      <div class="preview-item">
        <div class="preview-item-image">
          <i class="fas fa-seedling"></i>
        </div>
        <div class="preview-item-details">
          <h4>${item.name || 'Organic Product'}</h4>
          <p>Qty: ${item.quantity || 1} × ₹${item.price || 0}</p>
        </div>
        <div class="preview-item-price">
          ₹${itemTotal}
        </div>
      </div>
    `;
  });
  
  // Add total row
  itemsHtml += `
    <div style="padding: 15px 0; margin-top: 10px; border-top: 2px solid #e8f5e9;">
      <div style="display: flex; justify-content: space-between; font-weight: bold; color: #2E7D32;">
        <span>Total</span>
        <span>₹${total}</span>
      </div>
    </div>
  `;
  
  container.innerHTML = itemsHtml;
}

// Add some interactive animations
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    // Add click animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 200);
  });
});

function confirmPayment(){

alert("Payment Successful! Your order is confirmed.");

}