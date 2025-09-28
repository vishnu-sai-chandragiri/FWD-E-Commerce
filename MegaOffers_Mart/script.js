// Products
const products = [
    { id: 1, name: "I phone", category: "electronics", price: 1150, desc: "Latest apple with powerful features.", img: "images/phone.jpg" },
    { id: 2, name: "Wireless Headphones", category: "electronics", price: 40, desc: "Noise-cancelling headphones.", img: "images/headphones.jpg" },
    { id: 3, name: "Men's Jacket", category: "fashion", price: 24, desc: "Stylish winter wear.", img: "images/jacket.jpg" },
    { id: 4, name: "Sofa Set", category: "home", price: 450, desc: "Comfortable and modern sofa.", img: "images/sofa.jpg" },
    { id: 5, name: "Sneakers", category: "fashion", price: 19, desc: "Trendy running shoes.", img: "images/sneakers.jpg" },
    { id: 6, name: "Smartwatch", category: "electronics", price: 150, desc: "Track fitness and notifications.", img: "images/smartwatch.jpg" },
    { id: 7, name: "Laptop Pro", category: "electronics", price: 1299, desc: "High performance laptop.", img: "images/laptop.jpg" },
    { id: 8, name: "T-shirt Pack", category: "fashion", price: 8, desc: "Comfortable cotton wear.", img: "images/tshirt.jpg" },
    { id: 9, name: "Dining Table", category: "home", price: 391, desc: "Wooden 4-seater dining set.", img: "images/dining.jpg" },
    { id: 10, name: "Table Lamp", category: "home", price: 29, desc: "Modern bedside lamp.", img: "images/lamp.jpg" },
    { id: 11, name: "Backpack", category: "fashion", price: 25, desc: "Durable travel bag.", img: "images/backpack.jpg" },
    { id: 12, name: "Gaming Console", category: "electronics", price: 99, desc: "Next-gen gaming experience.", img: "images/console.jpg" },
    { id: 13, name: "Coffee Maker", category: "home", price: 39, desc: "Brew coffee instantly.", img: "images/coffeemaker.jpg" },
    { id: 14, name: "Bluetooth Speaker", category: "electronics", price: 29, desc: "Portable sound system.", img: "images/speaker.jpg" },
    { id: 15, name: "Watch", category: "accessories", price: 70, desc: "Classic leather strap.", img: "images/watch.jpg" },
    { id: 16, name: "Sunglasses", category: "accessories", price: 24, desc: "Stylish UV protection.", img: "images/sunglasses.jpg" },
    { id: 17, name: "Handbag", category: "fashion", price: 20, desc: "Elegant leather bag.", img: "images/handbag.jpg" },
    { id: 18, name: "Earbuds", category: "electronics", price: 39, desc: "True wireless sound.", img: "images/earbuds.jpg" },
    { id: 19, name: "Wall Art", category: "home", price: 55, desc: "Decorative painting.", img: "images/art.jpg" },
    { id: 20, name: "Perfume", category: "accessories", price: 59, desc: "Long lasting fragrance.", img: "images/perfume.jpg" },
    { id: 21, name: "Casual Jeans", category: "fashion", price: 15, desc: "Comfort fit blue jeans.", img: "images/jeans.jpg" },
    { id: 22, name: "Comfy Bed", category: "home", price: 599, desc: "King size bed with storage.", img: "images/bed.jpg" },
    { id: 23, name: "Chair", category: "home", price: 90, desc: "Ergonomic mesh chair.", img: "images/chair.jpg" },
    { id: 24, name: "Dining Table", category: "home", price: 149, desc: "Spacious wooden table.", img: "images/table.jpg" },
    { id: 25, name: "Designer Dress", category: "fashion", price: 89, desc: "Elegant evening wear.", img: "images/dress.jpg" },
    { id: 26, name: "Slim Laptop", category: "electronics", price: 899, desc: "Lightweight productivity.", img: "images/laptop2.jpg" },
    { id: 27, name: "Trendy Handbag", category: "fashion", price: 35, desc: "Everyday carry bag.", img: "images/handbag2.jpg" },
    { id: 28, name: "Smartwatch pro", category: "electronics", price: 100, desc: "Advanced health tracking.", img: "images/smartwatch2.jpg" },
    { id: 29, name: "Wireless Earbuds Pro", category: "electronics", price: 50, desc: "ANC and long battery.", img: "images/earbuds2.jpg" },
    { id: 30, name: "Perfume", category: "accessories", price: 29, desc: "Premium fragrance.", img: "images/perfume2.jpg" },
    { id: 31, name: "Mens belt", category: "accessories", price: 19, desc: "Premium look.", img: "images/belt.jpg" },
    { id: 32, name: "Iqoo mobile", category: "electronics", price: 999, desc: "Adavanced Android model.", img: "images/iqoo.jpg" }
];

const productList = document.getElementById("product-list");
const featuredSlider = document.getElementById("featured-slider");
const cart = document.getElementById("cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const modal = document.getElementById("product-modal");

let cartItems = [];
let currentProduct = null;

// Display Products
function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}" onclick="openModal(${p.id})">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="price">₹${convertToINR(p.price)} <span class="offer">${getOfferText(p)}</span></div>
            <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        `;
        productList.appendChild(card);
    });
}
displayProducts(products);

// Featured Products Slider
function displayFeatured() {
    featuredSlider.innerHTML = "";
    products.slice(0, 6).forEach(p => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");
        slide.innerHTML = `
            <img src="${p.img}" alt="${p.name}" onclick="openModal(${p.id})">
            <p>${p.name}</p>
        `;
        featuredSlider.appendChild(slide);
    });
}
displayFeatured();

// Swiper Init
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 2,
    spaceBetween: 20,
    loop: true,
    autoplay: { delay: 2500, disableOnInteraction: false },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cartItems.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cartItems.push({...product, qty: 1 });
    }
    updateCart();
    showToast("added to cart");
}

// Update Cart
function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cartItems.forEach(item => {
        total += item.price * item.qty;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <span>${item.name} x${item.qty}</span>
            <span>₹${convertToINR(item.price * item.qty)}</span>
            <button onclick="removeFromCart(${item.id})">❌</button>
        `;
        cartItemsContainer.appendChild(div);
    });
    cartTotal.innerText = `₹${convertToINR(total)}`;
    cartCount.innerText = cartItems.reduce((sum, item) => sum + item.qty, 0);
}

// Remove from Cart
function removeFromCart(id) {
    cartItems = cartItems.filter(item => item.id !== id);
    updateCart();
}

// Toggle Cart
function toggleCart() {
    cart.classList.toggle("open");
}

// Checkout
function checkout() {
    if (cartItems.length === 0) {
        alert("Your cart is empty.");
        return;
    }
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) {
        window.location.href = "login.html";
        return;
    }
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const order = {
        id: Date.now(),
        userEmail: user.email,
        items: cartItems,
        total: cartItems.reduce((sum, i) => sum + i.price * i.qty, 0),
        placedAt: new Date().toISOString()
    };
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    cartItems = [];
    updateCart();
    alert("Order placed successfully!");
}

// Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        if (category === "all") {
            displayProducts(products);
        } else {
            displayProducts(products.filter(p => p.category === category));
        }
    });
});

// Search
document.getElementById("search").addEventListener("keyup", e => {
    const keyword = e.target.value.toLowerCase();
    displayProducts(products.filter(p => p.name.toLowerCase().includes(keyword)));
});

// Modal with Reviews
function openModal(id) {
    currentProduct = products.find(p => p.id === id);
    document.getElementById("modal-img").src = currentProduct.img;
    document.getElementById("modal-name").textContent = currentProduct.name;
    document.getElementById("modal-desc").textContent = currentProduct.desc;
    document.getElementById("modal-price").innerHTML = `₹${convertToINR(currentProduct.price)} ${getOfferText(currentProduct)}`;
    document.getElementById("modal-add-cart").setAttribute("onclick", `addToCart(${id})`);
    loadReviews();
    modal.classList.add("active");
}

function closeModal() {
    modal.classList.remove("active");
}

// Reviews
function loadReviews() {
    const reviewList = document.getElementById("review-list");
    reviewList.innerHTML = "";
    const reviews = JSON.parse(localStorage.getItem("reviews_" + currentProduct.id)) || [];
    reviews.forEach(r => {
        const div = document.createElement("div");
        div.classList.add("review");
        div.innerHTML = `
            <strong>${r.name}</strong>
            <span>${"⭐".repeat(r.rating)}</span>
            <p>${r.text}</p>
        `;
        reviewList.appendChild(div);
    });
}

function addReview() {
    const name = document.getElementById("reviewer").value;
    const rating = parseInt(document.getElementById("rating").value);
    const text = document.getElementById("review-text").value;

    if (!name || !rating || !text) {
        alert("Please fill all review fields!");
        return;
    }

    const reviews = JSON.parse(localStorage.getItem("reviews_" + currentProduct.id)) || [];
    reviews.push({ name, rating, text });
    localStorage.setItem("reviews_" + currentProduct.id, JSON.stringify(reviews));

    document.getElementById("reviewer").value = "";
    document.getElementById("rating").value = "";
    document.getElementById("review-text").value = "";

    loadReviews();
}

// INR helpers and offers
function convertToINR(amountUSD) {
    // Simple static conversion or treat numbers as rupees directly
    return Math.round(amountUSD * 83);
}

function getOfferText(product) {
    const discountPercent = [5, 10, 12, 15, 18, 20][product.id % 6];
    const original = Math.round(convertToINR(product.price) * (100 + discountPercent) / 100);
    return `<span style="color:#22c55e;">(${discountPercent}% OFF)</span>`;
}

// Profile / auth area
function renderAuthArea() {
    const authArea = document.getElementById("authArea");
    if (!authArea) return;
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (user) {
        authArea.innerHTML = `
            <div class="profile-menu">
                <div class="profile-trigger" onclick="toggleProfileMenu()">👤 ${user.name}</div>
                <div id="profileDropdown" class="profile-dropdown">
                    <a href="orders.html">My Orders</a>
                    <button onclick="logout()">Logout</button>
                </div>
            </div>
        `;
    } else {
        authArea.innerHTML = `
            <a href="login.html" class="auth-btn">Login</a>
            <a href="signup.html" class="auth-btn">Sign Up</a>
        `;
    }
}

function toggleProfileMenu() {
    const dd = document.getElementById("profileDropdown");
    if (dd) dd.classList.toggle("open");
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

renderAuthArea();

// Toast
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1200);
}