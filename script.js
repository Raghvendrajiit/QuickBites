// Form validation for login and signup pages
function validateForm(event) {
    event.preventDefault(); // Prevent form submission

    const form = event.target;
    const email = form.querySelector("input[name='email']").value;
    const password = form.querySelector("input[name='password']").value;

    if (!email || !password) {
        alert("Please fill in all fields.");
        return false;
    }

    // Simple email format validation
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    alert("LOGGED IN SUCCESSFULLY!");
    form.submit(); // Proceed with form submission
}

// Add to cart functionality
let cart = [];

function addToCart(itemName, itemPrice) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: itemName, price: itemPrice, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cart-count").textContent = count;
}

// Call updateCartCount on page load
document.addEventListener("DOMContentLoaded", updateCartCount);


function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Display order summary
function displayOrderSummary() {
    const orderSummary = document.getElementById("order-summary");
    const totalPriceEl = document.getElementById("total-price");

    if (!orderSummary || !totalPriceEl) return;

    orderSummary.innerHTML = ""; // Clear existing items
    let total = 0;

    cart.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = `${item.name} - $${item.price}`;
        orderSummary.appendChild(listItem);
        total += item.price;
    });

    totalPriceEl.textContent = `Total: $${total.toFixed(2)}`;
}
