const products = [
  { id: 1, name: 'Classic Sneakers', price: 49.99, image: "img/Classic Sneakers.jpg" },
  { id: 2, name: 'Canvas Backpack', price: 39.5, image: "img/canvas backpack.webp" },
  { id: 3, name: 'Wireless Headphones', price: 89.0, image: "img/Wireless Headphones.avif" },
  { id: 4, name: 'Phone Cover', price: 12.25, image: "img/phone cover.webp" },
  { id: 5, name: 'Sunglasses', price: 24.99, image: "img/sunglasses.webp" }, 
  { id: 6, name: 'Notebook', price: 7.5, image: "img/notebook.jpg" } 
];

// Load the cart from localStorage or empty if not found
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// DOM Elements
const productList = document.getElementById("product-list");
const cartContainer = document.getElementById("cartList");
const totalDisplay = document.getElementById("totalPrice");
const searchInput = document.getElementById("search");
const message = document.getElementById("success-message");

// Render products
const renderProducts = (items = products) => {
  productList.innerHTML = items.map(p => `
    <div class="product">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Price: $${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join('');
};

// Add to cart
const addToCart = (id) => {
  const product = products.find(p => p.id === id);
  const item = cart.find(c => c.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  showMessage(`${product.name} added to cart!`);
};

// Render cart
const renderCart = () => {
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Your cart is empty.</p>';
    totalDisplay.textContent = "0";
    return;
  }

  cartContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>Price: $${item.price.toFixed(2)}</p>
      <p>Quantity:
        <button onclick="changeQuantity(${item.id}, -1)">-</button>
        ${item.quantity}
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </p>
      <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalDisplay.textContent = total.toFixed(2);

  saveCart();
};

// Change quantity
const changeQuantity = (id, delta) => {
  const item = cart.find(c => c.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) removeFromCart(id);
  }
  saveCart();
  renderCart();
};

// Remove item
const removeFromCart = (id) => {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
};

// Save cart to localStorage
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Search products
searchInput.addEventListener("input", (e) => {
  const searchText = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchText));
  renderProducts(filtered);
});
// Clear search button
const clearSearchBtn = document.getElementById("clearSearch");
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderProducts(products);
});

// Success message
const showMessage = (text) => {
  message.textContent = text;
  message.classList.remove('hidden');
  setTimeout(() => message.classList.add('hidden'), 2000);
};

renderProducts();
renderCart();
