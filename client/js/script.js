const API = "https://novacart-8ksd.onrender.com/api/products";

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");

// Load Products From Backend
async function loadProducts() {
    try {
        const res = await fetch(API);
        const data = await res.json();

        products = data.products;
        displayProducts();

    } catch (err) {
        console.log("Error:", err);
    }
}

// Display Products
function displayProducts() {

    productList.innerHTML = "";

    products.forEach(product => {

        productList.innerHTML += `
        <div class="card">

            <div class="badge">20% OFF</div>

            <div class="wishlist" onclick="toggleWishlist(this)">
                ❤
            </div>

            <a href="product.html">
                <img src="${product.image || "https://picsum.photos/300"}">
            </a>

            <h3>${product.name}</h3>

            <div class="rating">
                ⭐⭐⭐⭐☆
            </div>

            <p>
                <span class="old-price">
                    ₹${product.price + 1000}
                </span>

                <span class="new-price">
                    ₹${product.price}
                </span>
            </p>

            <button onclick="addToCart('${product._id}')">
                Add To Cart
            </button>

            <button class="buy-btn" onclick="window.location.href='checkout.html'">
                Buy Now
            </button>

        </div>
        `;

    });

}

// Add To Cart
function addToCart(id) {

    const item = products.find(p => p._id === id);

    if (!item) return;

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

    alert(item.name + " Added To Cart Successfully");
}

// Search
const search = document.getElementById("search");

if (search) {

    search.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            const name = card.querySelector("h3").innerText.toLowerCase();

            card.style.display = name.includes(value) ? "block" : "none";

        });

    });

}

// Category Filter
function filterProduct(name) {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const title = card.querySelector("h3").innerText;

        if (name === "All" || title.includes(name)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// Wishlist
function toggleWishlist(item) {

    item.classList.toggle("active");

}
function updateCartCount() {
    const count = document.getElementById("count");

    if (count) {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        count.innerText = cart.length;
    }
}
// Load Products
loadProducts();
updateCartCount();
window.addEventListener("focus", updateCartCount);