// ============= PRODUCT CATALOG =============
const products = [
  // DRESSES - Complete Collection (30 Styles)
  { id: 1, name: 'Casual Summer Dress', price: 34.99, stock: 25, category: 'Dresses' },
  { id: 2, name: 'Formal Evening Dress', price: 89.99, stock: 15, category: 'Dresses' },
  { id: 3, name: 'Floral Maxi Dress', price: 54.99, stock: 18, category: 'Dresses' },
  { id: 4, name: 'Black Cocktail Dress', price: 74.99, stock: 20, category: 'Dresses' },
  { id: 5, name: 'Denim Shirt Dress', price: 44.99, stock: 22, category: 'Dresses' },
  { id: 6, name: 'Wrap Midi Dress', price: 59.99, stock: 19, category: 'Dresses' },
  { id: 7, name: 'Summer Linen Dress', price: 39.99, stock: 26, category: 'Dresses' },
  { id: 8, name: 'Polka Dot Dress', price: 44.99, stock: 17, category: 'Dresses' },
  { id: 9, name: 'Sleeveless Shift Dress', price: 49.99, stock: 21, category: 'Dresses' },
  { id: 10, name: 'Vintage Print Dress', price: 64.99, stock: 14, category: 'Dresses' },
  { id: 11, name: 'Striped Shirt Dress', price: 41.99, stock: 23, category: 'Dresses' },
  { id: 12, name: 'Bohemian Flow Dress', price: 52.99, stock: 16, category: 'Dresses' },
  { id: 13, name: 'White Lace Dress', price: 69.99, stock: 12, category: 'Dresses' },
  { id: 14, name: 'Red Velvet Dress', price: 79.99, stock: 11, category: 'Dresses' },
  { id: 15, name: 'Navy Blue Dress', price: 54.99, stock: 24, category: 'Dresses' },
  { id: 16, name: 'Flowy Garden Dress', price: 47.99, stock: 20, category: 'Dresses' },
  { id: 17, name: 'Elegant Gown Dress', price: 95.99, stock: 8, category: 'Dresses' },
  { id: 18, name: 'Casual Sundress', price: 35.99, stock: 28, category: 'Dresses' },
  { id: 19, name: 'Burgundy Party Dress', price: 72.99, stock: 13, category: 'Dresses' },
  { id: 20, name: 'Pastel Pink Dress', price: 48.99, stock: 21, category: 'Dresses' },
  { id: 21, name: 'Layered Tulle Dress', price: 65.99, stock: 15, category: 'Dresses' },
  { id: 22, name: 'Minimalist Chic Dress', price: 51.99, stock: 19, category: 'Dresses' },
  { id: 23, name: 'Emerald Green Dress', price: 68.99, stock: 10, category: 'Dresses' },
  { id: 24, name: 'Gold Sequin Dress', price: 85.99, stock: 9, category: 'Dresses' },
  { id: 25, name: 'Peach Ombre Dress', price: 55.99, stock: 17, category: 'Dresses' },
  { id: 26, name: 'Sage Green Maxi', price: 62.99, stock: 14, category: 'Dresses' },
  { id: 27, name: 'Blush Rose Dress', price: 61.99, stock: 16, category: 'Dresses' },
  { id: 28, name: 'Teal Bodycon Dress', price: 58.99, stock: 18, category: 'Dresses' },
  { id: 29, name: 'Silver Metallic Dress', price: 77.99, stock: 12, category: 'Dresses' },
  { id: 30, name: 'Coral Sunset Dress', price: 53.99, stock: 22, category: 'Dresses' },
];

// ============= SHOPPING CART =============
let cart = [];
const TAX_RATE = 0.08;
let salesLog = [];

// ============= LOCALSTORAGE FUNCTIONS =============
function saveToLocalStorage() {
  localStorage.setItem('pos_salesLog', JSON.stringify(salesLog));
  localStorage.setItem('pos_cart', JSON.stringify(cart));
  localStorage.setItem('pos_products', JSON.stringify(products));
  localStorage.setItem('pos_transactionId', document.getElementById('transaction-id').textContent);
}

function loadFromLocalStorage() {
  // Load sales log
  const savedSalesLog = localStorage.getItem('pos_salesLog');
  if (savedSalesLog) {
    const parsedLog = JSON.parse(savedSalesLog);
    // Convert timestamps back to Date objects
    salesLog = parsedLog.map(sale => ({
      ...sale,
      timestamp: new Date(sale.timestamp)
    }));
  }

  // Load cart
  const savedCart = localStorage.getItem('pos_cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  // Load product stock levels
  const savedProducts = localStorage.getItem('pos_products');
  if (savedProducts) {
    const parsedProducts = JSON.parse(savedProducts);
    products.forEach((product, index) => {
      if (parsedProducts[index]) {
        product.stock = parsedProducts[index].stock;
        product.price = parsedProducts[index].price;
        product.name = parsedProducts[index].name;
      }
    });
    // Add any new products that were added to localStorage
    parsedProducts.forEach(parsedProduct => {
      if (!products.find(p => p.id === parsedProduct.id)) {
        products.push(parsedProduct);
      }
    });
  }

  // Load transaction ID
  const savedTransactionId = localStorage.getItem('pos_transactionId');
  if (savedTransactionId) {
    document.getElementById('transaction-id').textContent = savedTransactionId;
  }
}

// ============= PRODUCT RENDERING =============
function renderProducts(productsToRender = products) {
  const productGrid = document.getElementById('product-grid');
  productGrid.innerHTML = '';

  if (productsToRender.length === 0) {
    productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">No products found</p>';
    return;
  }

  productsToRender.forEach(product => {
    let stockColor = '#4caf50'; // Green
    if (product.stock <= 5) {
      stockColor = '#ff6b6b'; // Red
    } else if (product.stock <= 10) {
      stockColor = '#ffc107'; // Yellow
    }

    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-category">Dresses</div>
      <div class="product-name">${product.name}</div>
      <div class="product-price">$${product.price.toFixed(2)}</div>
      <div class="product-stock" style="color: ${stockColor}; font-weight: bold;">Stock: ${product.stock}</div>
      <button class="btn-add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
}

function filterProducts(searchTerm) {
  const lowerSearchTerm = searchTerm.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(lowerSearchTerm)
  );
  renderProducts(filteredProducts);
}

// ============= INITIALIZATION =============
document.addEventListener('DOMContentLoaded', function() {
  loadFromLocalStorage();
  renderProducts();
  updateCart();
  updateTime();
  setInterval(updateTime, 1000);
});

// ============= CART FUNCTIONS =============
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  
  if (!product || product.stock <= 0) {
    showNotification(`"${product ? product.name : 'Product'}" is out of stock!`, 'error');
    return;
  }

  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity++;
      showNotification(`Added 1 more "${product.name}" to cart! (Total: ${existingItem.quantity})`, 'success');
    } else {
      showNotification(`Cannot exceed available stock of ${product.stock}!`, 'error');
      return;
    }
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      quantity: 1
    });
    showNotification(`"${product.name}" added to cart!`, 'success');
  }

  updateCart();
  saveToLocalStorage();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
  saveToLocalStorage();
}

function updateQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  const product = products.find(p => p.id === productId);
  
  if (!item) return;
  
  const qty = parseInt(quantity);
  
  if (qty <= 0) {
    removeFromCart(productId);
  } else if (qty > product.stock) {
    showNotification(`Cannot exceed available stock of ${product.stock}!`, 'error');
  } else {
    item.quantity = qty;
    updateCart();
    saveToLocalStorage();
  }
}

function updateCart() {
  const cartItemsElement = document.getElementById('cart-items');
  const emptyMessage = document.getElementById('empty-cart-message');

  if (cart.length === 0) {
    cartItemsElement.innerHTML = '';
    emptyMessage.style.display = 'block';
  } else {
    emptyMessage.style.display = 'none';
    cartItemsElement.innerHTML = '';

    cart.forEach(item => {
      const row = document.createElement('tr');
      const itemTotal = (item.price * item.quantity).toFixed(2);
      
      row.innerHTML = `
        <td>${item.name}</td>
        <td><input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)" class="qty-input"></td>
        <td>$${item.price.toFixed(2)}</td>
        <td>$${itemTotal}</td>
        <td><button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button></td>
      `;
      
      cartItemsElement.appendChild(row);
    });
  }

  updateTotals();
}

function updateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function clearCart() {
  if (cart.length === 0) {
    showNotification('Cart is already empty!', 'error');
    return;
  }
  
  if (confirm('Are you sure you want to clear the cart?')) {
    cart = [];
    updateCart();
    saveToLocalStorage();
    showNotification('Cart cleared!', 'success');
  }
}

// ============= PAYMENT & CHECKOUT =============
function processPayment() {
  if (cart.length === 0) {
    showNotification('Please add items to cart first!', 'error');
    return;
  }

  // Get operator
  const operator = document.getElementById('operator-select').value;
  if (!operator) {
    showNotification('Please select an operator!', 'error');
    return;
  }

  // Get payment method
  const paymentMethod = document.getElementById('payment-method').value;
  
  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  // Reduce stock
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      product.stock -= item.quantity;
    }
  });

  // Refresh product display
  renderProducts();

  // Log the sale
  const saleRecord = {
    transactionId: document.getElementById('transaction-id').textContent,
    timestamp: new Date(),
    items: [...cart],
    subtotal: subtotal,
    tax: tax,
    total: total,
    paymentMethod: paymentMethod,
    operator: operator
  };
  salesLog.push(saleRecord);

  // Display receipt
  showReceipt(paymentMethod, subtotal, tax, total, operator);

  // Update transaction ID for next transaction
  updateTransactionId();
  
  // Save all changes to localStorage
  saveToLocalStorage();
}

function showReceipt(paymentMethod, subtotal, tax, total, operator) {
  const receiptDetails = document.getElementById('receipt-details');
  const transactionId = document.getElementById('transaction-id').textContent;
  const currentDate = new Date();
  const dateString = currentDate.toLocaleDateString();
  const timeString = currentDate.toLocaleTimeString();

  let receiptHTML = `
    <div class="receipt-line">
      <span>Transaction ID:</span>
      <span>#${transactionId}</span>
    </div>
    <div class="receipt-line">
      <span>Operator:</span>
      <span>${operator}</span>
    </div>
    <div class="receipt-line">
      <span>Date:</span>
      <span>${dateString}</span>
    </div>
    <div class="receipt-line">
      <span>Time:</span>
      <span>${timeString}</span>
    </div>
    <div class="receipt-divider"></div>
    <div class="receipt-line"><strong>Items Purchased:</strong></div>
  `;

  cart.forEach(item => {
    const itemTotal = (item.price * item.quantity).toFixed(2);
    receiptHTML += `
      <div class="receipt-line" style="margin-left: 15px;">
        <span>${item.quantity}x ${item.name}</span>
        <span>$${itemTotal}</span>
      </div>
    `;
  });

  receiptHTML += `
    <div class="receipt-divider"></div>
    <div class="receipt-line">
      <span>Subtotal:</span>
      <span>$${subtotal.toFixed(2)}</span>
    </div>
    <div class="receipt-line">
      <span>Tax (8%):</span>
      <span>$${tax.toFixed(2)}</span>
    </div>
    <div class="receipt-total">
      <span>TOTAL:</span>
      <span>$${total.toFixed(2)}</span>
    </div>
    <div class="receipt-divider"></div>
    <div class="receipt-line">
      <span>Payment Method:</span>
      <span>${paymentMethod.toUpperCase()}</span>
    </div>
    <div class="thank-you">✓ Thank you for your purchase!</div>
  `;

  receiptDetails.innerHTML = receiptHTML;

  // Show modal
  const modal = document.getElementById('receipt-modal');
  modal.classList.remove('hidden');
}

function closeReceipt() {
  const modal = document.getElementById('receipt-modal');
  modal.classList.add('hidden');

  // Clear cart for new transaction
  cart = [];
  updateCart();
  saveToLocalStorage();
  
  // Show confirmation
  showNotification('Ready for next transaction!', 'success');
}

// ============= UTILITY FUNCTIONS =============
function updateTransactionId() {
  const transactionElement = document.getElementById('transaction-id');
  let currentId = parseInt(transactionElement.textContent);
  currentId++;
  transactionElement.textContent = String(currentId).padStart(4, '0');
}

function updateTime() {
  const timeElement = document.getElementById('current-time');
  const now = new Date();
  timeElement.textContent = now.toLocaleTimeString();
}

// ============= NOTIFICATION SYSTEM =============
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)'};
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    z-index: 2000;
    font-weight: 600;
    animation: slideInRight 0.3s ease;
    max-width: 400px;
  `;
  
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============= SALES HISTORY =============
function getSalesLog() {
  return salesLog;
}

function openOrdersModal() {
  const ordersList = document.getElementById('orders-list');
  ordersList.innerHTML = '';

  if (salesLog.length === 0) {
    ordersList.innerHTML = '<p style="text-align: center; color: #999; padding: 30px;">No orders yet</p>';
  } else {
    salesLog.forEach((sale, index) => {
      const orderCard = document.createElement('div');
      orderCard.className = 'order-card';
      orderCard.innerHTML = `
        <div class="order-header">
          <div class="order-id">Transaction #${sale.transactionId}</div>
          <div class="order-amount">$${sale.total.toFixed(2)}</div>
        </div>
        <div class="order-details">
          <div class="detail-row">
            <span>Operator:</span>
            <span>${sale.operator || 'N/A'}</span>
          </div>
          <div class="detail-row">
            <span>Date:</span>
            <span>${sale.timestamp.toLocaleDateString()} ${sale.timestamp.toLocaleTimeString()}</span>
          </div>
          <div class="detail-row">
            <span>Items:</span>
            <span>${sale.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</span>
          </div>
          <div class="detail-row">
            <span>Payment:</span>
            <span>${sale.paymentMethod.toUpperCase()}</span>
          </div>
        </div>
        <button class="btn btn-danger-small" onclick="initiateDelete(${index})">Delete Order</button>
      `;
      ordersList.appendChild(orderCard);
    });
  }

  document.getElementById('orders-modal').classList.remove('hidden');
}

function closeOrdersModal() {
  document.getElementById('orders-modal').classList.add('hidden');
}

let deleteOrderIndex = null;

function initiateDelete(index) {
  deleteOrderIndex = index;
  document.getElementById('delete-password').value = '';
  document.getElementById('delete-modal').classList.remove('hidden');
}

function cancelDelete() {
  deleteOrderIndex = null;
  document.getElementById('delete-modal').classList.add('hidden');
  document.getElementById('delete-password').value = '';
}

function confirmDelete() {
  const password = document.getElementById('delete-password').value;
  const CORRECT_PASSWORD = '0987';

  if (password === CORRECT_PASSWORD) {
    if (deleteOrderIndex !== null) {
      const deletedOrder = salesLog[deleteOrderIndex];
      salesLog.splice(deleteOrderIndex, 1);
      saveToLocalStorage();
      
      showNotification(`Order #${deletedOrder.transactionId} deleted successfully!`, 'success');
      cancelDelete();
      openOrdersModal(); // Refresh orders list
    }
  } else {
    showNotification('Incorrect password!', 'error');
    document.getElementById('delete-password').value = '';
  }
}

// ============= RECENT SALES DISPLAY =============
function openRecentSalesModal() {
  const recentSalesItems = document.getElementById('recent-sales-items');
  recentSalesItems.innerHTML = '';

  // Calculate statistics
  let totalRevenue = 0;
  let totalTransactions = 0;
  salesLog.forEach(sale => {
    totalRevenue += sale.total;
    totalTransactions++;
  });
  const averageSale = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  // Update statistics display
  document.getElementById('total-transactions').textContent = totalTransactions;
  document.getElementById('total-revenue').textContent = `$${totalRevenue.toFixed(2)}`;
  document.getElementById('average-sale').textContent = `$${averageSale.toFixed(2)}`;

  if (salesLog.length === 0) {
    recentSalesItems.innerHTML = '<p style="text-align: center; color: #999; padding: 30px;">No sales yet</p>';
  } else {
    // Display only last 10 sales
    const recentSales = salesLog.slice(-10).reverse();
    recentSales.forEach((sale, index) => {
      const saleCard = document.createElement('div');
      saleCard.className = 'recent-sale-card';
      saleCard.innerHTML = `
        <div class="sale-header">
          <div class="sale-id">Transaction #${sale.transactionId}</div>
          <div class="sale-amount">$${sale.total.toFixed(2)}</div>
        </div>
        <div class="sale-info">
          <div class="info-row">
            <span>Date:</span>
            <span>${sale.timestamp.toLocaleDateString()} ${sale.timestamp.toLocaleTimeString()}</span>
          </div>
          <div class="info-row">
            <span>Items:</span>
            <span>${sale.items.length} item(s)</span>
          </div>
          <div class="info-row">
            <span>Payment:</span>
            <span>${sale.paymentMethod.toUpperCase()}</span>
          </div>
        </div>
      `;
      recentSalesItems.appendChild(saleCard);
    });
  }

  document.getElementById('recent-sales-modal').classList.remove('hidden');
}

function closeRecentSalesModal() {
  document.getElementById('recent-sales-modal').classList.add('hidden');
}

// ============= STOCK MANAGEMENT =============
function updateProductDisplayStock(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  // Get all product cards
  const productCards = document.querySelectorAll('.product-card');
  
  // Find the card by matching the product name
  productCards.forEach((card, index) => {
    const cardNameElement = card.querySelector('.product-name');
    if (cardNameElement && cardNameElement.textContent === product.name) {
      // Update stock display
      const stockElement = card.querySelector('.product-stock');
      if (stockElement) {
        let stockColor = '#4caf50'; // Green
        if (product.stock <= 5) {
          stockColor = '#ff6b6b'; // Red (low stock)
        } else if (product.stock <= 10) {
          stockColor = '#ffc107'; // Yellow (medium stock)
        }
        stockElement.textContent = `Stock: ${product.stock}`;
        stockElement.style.color = stockColor;
        stockElement.style.fontWeight = 'bold';
      }

      // Update the price if needed
      const priceElement = card.querySelector('.product-price');
      if (priceElement) {
        priceElement.textContent = `$${product.price.toFixed(2)}`;
      }
    }
  });
}

function updateAllProductDisplay() {
  products.forEach(product => {
    updateProductDisplayStock(product.id);
  });
}

function requestStockManagementAccess() {
  document.getElementById('access-password').value = '';
  document.getElementById('password-auth-modal').classList.remove('hidden');
}

function verifyAccessPassword() {
  const password = document.getElementById('access-password').value;
  const CORRECT_PASSWORD = '0987';

  if (!password) {
    showNotification('Please enter the password!', 'error');
    return;
  }

  if (password !== CORRECT_PASSWORD) {
    showNotification('Incorrect password!', 'error');
    document.getElementById('access-password').value = '';
    return;
  }

  // Password correct, proceed to stock management
  document.getElementById('password-auth-modal').classList.add('hidden');
  openStockManagementModal();
}

function cancelAccessPassword() {
  document.getElementById('password-auth-modal').classList.add('hidden');
}

function switchStockTab(tab) {
  // Hide all tabs
  document.getElementById('edit-stock-tab').classList.add('hidden');
  document.getElementById('add-dress-tab').classList.add('hidden');
  
  // Remove active class from all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  
  // Show selected tab
  if (tab === 'edit') {
    document.getElementById('edit-stock-tab').classList.remove('hidden');
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
  } else if (tab === 'add') {
    document.getElementById('add-dress-tab').classList.remove('hidden');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
  }
}

function openStockManagementModal() {
  const productSelect = document.getElementById('product-select');
  
  // Populate product dropdown
  productSelect.innerHTML = '<option value="">-- Select a dress --</option>';
  products.forEach(product => {
    const option = document.createElement('option');
    option.value = product.id;
    option.textContent = `${product.name} (Current: ${product.stock})`;
    productSelect.appendChild(option);
  });
  
  // Reset form
  productSelect.value = '';
  document.getElementById('current-stock-display').textContent = '0';
  document.getElementById('new-stock-amount').value = '';
  document.getElementById('new-dress-name').value = '';
  document.getElementById('new-dress-price').value = '';
  document.getElementById('new-dress-stock').value = '';
  
  // Reset to edit tab
  switchStockTab('edit');
  
  // Show modal
  document.getElementById('stock-management-modal').classList.remove('hidden');
}

function closeStockManagementModal() {
  document.getElementById('stock-management-modal').classList.add('hidden');
}

function updateStockDisplay() {
  const productId = parseInt(document.getElementById('product-select').value);
  if (productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
      document.getElementById('current-stock-display').textContent = product.stock;
    }
  } else {
    document.getElementById('current-stock-display').textContent = '0';
  }
}

function updateStock() {
  const productId = parseInt(document.getElementById('product-select').value);
  const newStockAmount = parseInt(document.getElementById('new-stock-amount').value);

  // Validation
  if (!productId) {
    showNotification('Please select a product!', 'error');
    return;
  }

  if (isNaN(newStockAmount) || newStockAmount < 0) {
    showNotification('Please enter a valid stock amount!', 'error');
    return;
  }

  // Update stock
  const product = products.find(p => p.id === productId);
  if (product) {
    const oldStock = product.stock;
    product.stock = newStockAmount;
    saveToLocalStorage();
    
    const difference = newStockAmount - oldStock;
    const changeText = difference > 0 ? `+${difference}` : `${difference}`;
    showNotification(`Stock updated for "${product.name}" (${changeText}) - New: ${newStockAmount}`, 'success');
    
    // Refresh products display
    document.getElementById('search-input').value = '';
    renderProducts();
    
    // Refresh product dropdown
    openStockManagementModal();
  }
}

function addNewDress() {
  const dressName = document.getElementById('new-dress-name').value.trim();
  const dressPrice = parseFloat(document.getElementById('new-dress-price').value);
  const dressStock = parseInt(document.getElementById('new-dress-stock').value);

  // Validation
  if (!dressName) {
    showNotification('Please enter a dress name!', 'error');
    return;
  }

  if (isNaN(dressPrice) || dressPrice <= 0) {
    showNotification('Please enter a valid price!', 'error');
    return;
  }

  if (isNaN(dressStock) || dressStock < 0) {
    showNotification('Please enter a valid stock amount!', 'error');
    return;
  }

  // Get next product ID
  const nextId = Math.max(...products.map(p => p.id)) + 1;

  // Create new product
  const newDress = {
    id: nextId,
    name: dressName,
    price: dressPrice,
    stock: dressStock,
    category: 'Dresses'
  };

  // Add to products array
  products.push(newDress);
  saveToLocalStorage();

  showNotification(`New dress "${dressName}" added successfully! (ID: ${nextId}, Price: $${dressPrice.toFixed(2)}, Stock: ${dressStock})`, 'success');

  // Render all products to show the new dress
  document.getElementById('search-input').value = '';
  renderProducts();

  // Reset form
  document.getElementById('new-dress-name').value = '';
  document.getElementById('new-dress-price').value = '';
  document.getElementById('new-dress-stock').value = '';

  // Refresh the modal
  openStockManagementModal();
}

// ============= TOOLS & BACKUP FUNCTIONS =============
function openToolsModal() {
  document.getElementById('tools-modal').classList.remove('hidden');
  // Set up restore file input
  document.getElementById('restore-file-input').addEventListener('change', handleRestoreFile);
}

function closeToolsModal() {
  document.getElementById('tools-modal').classList.add('hidden');
}

function downloadBackup() {
  const backupData = {
    salesLog: salesLog,
    products: products,
    transactionId: document.getElementById('transaction-id').textContent,
    backupDate: new Date().toISOString(),
    storeInfo: 'Clothing Store POS System'
  };

  const dataStr = JSON.stringify(backupData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `pos-backup-${new Date().toISOString().split('T')[0]}-${new Date().getTime()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showNotification('Backup downloaded successfully!', 'success');
}

function handleRestoreFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const backupData = JSON.parse(e.target.result);
      
      // Validate backup file structure
      if (!backupData.salesLog || !backupData.products) {
        showNotification('Invalid backup file format!', 'error');
        return;
      }

      // Confirm restore
      if (confirm('Are you sure you want to restore this backup? Current data will be replaced.')) {
        // Restore data
        salesLog = backupData.salesLog.map(sale => ({
          ...sale,
          timestamp: new Date(sale.timestamp)
        }));
        
        products.length = 0;
        backupData.products.forEach(p => products.push(p));
        
        document.getElementById('transaction-id').textContent = backupData.transactionId;
        saveToLocalStorage();
        
        renderProducts();
        updateCart();
        
        showNotification('Backup restored successfully!', 'success');
        closeToolsModal();
      }
    } catch (error) {
      showNotification('Error reading backup file: ' + error.message, 'error');
    }
  };
  reader.readAsText(file);
  
  // Reset file input
  event.target.value = '';
}

function exportReport() {
  const reportDate = new Date().toLocaleDateString();
  const reportTime = new Date().toLocaleTimeString();
  
  let totalRevenue = 0;
  let totalTransactions = 0;
  let totalItems = 0;
  
  salesLog.forEach(sale => {
    totalRevenue += sale.total;
    totalTransactions++;
    totalItems += sale.items.reduce((sum, item) => sum + item.quantity, 0);
  });

  const averageSale = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  let reportHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Sales Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
        h1 { color: #667eea; border-bottom: 3px solid #667eea; padding-bottom: 10px; }
        .report-header { background: #f8f9ff; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .stats { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 15px; margin-bottom: 30px; }
        .stat-box { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .stat-label { font-size: 12px; opacity: 0.9; margin-bottom: 10px; }
        .stat-value { font-size: 24px; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
        th { background: #667eea; color: white; padding: 12px; text-align: left; }
        td { padding: 10px; border-bottom: 1px solid #eee; }
        tr:nth-child(even) { background: #f8f9fa; }
        .footer { text-align: center; color: #999; margin-top: 30px; font-size: 12px; }
        @media print { body { margin: 0; } }
      </style>
    </head>
    <body>
      <h1>📊 Sales Report</h1>
      
      <div class="report-header">
        <p><strong>Generated:</strong> ${reportDate} at ${reportTime}</p>
        <p><strong>Store:</strong> Clothing Store POS System</p>
      </div>

      <h2>Summary Statistics</h2>
      <div class="stats">
        <div class="stat-box">
          <div class="stat-label">Total Transactions</div>
          <div class="stat-value">${totalTransactions}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Total Revenue</div>
          <div class="stat-value">$${totalRevenue.toFixed(2)}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Total Items Sold</div>
          <div class="stat-value">${totalItems}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Average Sale</div>
          <div class="stat-value">$${averageSale.toFixed(2)}</div>
        </div>
      </div>

      <h2>Transaction Details</h2>
      <table>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date & Time</th>
            <th>Operator</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment Method</th>
          </tr>
        </thead>
        <tbody>
  `;

  salesLog.forEach(sale => {
    const timestamp = new Date(sale.timestamp).toLocaleString();
    const items = sale.items.map(i => `${i.quantity}x ${i.name}`).join(', ');
    reportHTML += `
      <tr>
        <td>#${sale.transactionId}</td>
        <td>${timestamp}</td>
        <td>${sale.operator || 'N/A'}</td>
        <td>${items}</td>
        <td>$${sale.total.toFixed(2)}</td>
        <td>${sale.paymentMethod.toUpperCase()}</td>
      </tr>
    `;
  });

  reportHTML += `
        </tbody>
      </table>

      <h2>Inventory Status</h2>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Current Stock</th>
          </tr>
        </thead>
        <tbody>
  `;

  products.forEach(product => {
    reportHTML += `
      <tr>
        <td>${product.name}</td>
        <td>$${product.price.toFixed(2)}</td>
        <td>${product.stock}</td>
      </tr>
    `;
  });

  reportHTML += `
        </tbody>
      </table>

      <div class="footer">
        <p>This report was generated by Clothing Store POS System</p>
        <p>For more information, contact your store management</p>
      </div>
    </body>
    </html>
  `;

  // Open in new window for printing
  const printWindow = window.open('', '_blank');
  printWindow.document.write(reportHTML);
  printWindow.document.close();
  
  showNotification('Report generated! Use your browser\'s Print function to save as PDF', 'success');
}

// ============= DELETE PRODUCT FUNCTIONS =============
let deleteProductId = null;

function showDeleteProductConfirm() {
  const productId = parseInt(document.getElementById('product-select').value);
  if (!productId) {
    showNotification('Please select a product to delete!', 'error');
    return;
  }

  const product = products.find(p => p.id === productId);
  if (!product) return;

  deleteProductId = productId;
  document.getElementById('delete-product-name').textContent = `Delete: ${product.name}`;
  document.getElementById('delete-product-password').value = '';
  document.getElementById('delete-product-modal').classList.remove('hidden');
}

function cancelDeleteProduct() {
  deleteProductId = null;
  document.getElementById('delete-product-modal').classList.add('hidden');
}

function confirmDeleteProduct() {
  const password = document.getElementById('delete-product-password').value;
  const CORRECT_PASSWORD = '0987';

  if (!password) {
    showNotification('Please enter the password!', 'error');
    return;
  }

  if (password !== CORRECT_PASSWORD) {
    showNotification('Incorrect password!', 'error');
    document.getElementById('delete-product-password').value = '';
    return;
  }

  const product = products.find(p => p.id === deleteProductId);
  if (product) {
    const productName = product.name;
    products.splice(products.indexOf(product), 1);
    saveToLocalStorage();
    
    showNotification(`Product "${productName}" deleted successfully!`, 'success');
    cancelDeleteProduct();
    
    // Refresh display and modal
    renderProducts();
    document.getElementById('search-input').value = '';
    openStockManagementModal();
  }
}
