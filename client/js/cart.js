let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");

function loadCart() {

    if (cart.length === 0) {
        cartItems.innerHTML = "<h2 style='text-align:center;'>🛒 Your Cart is Empty</h2>";
        total.innerText = 0;
        return;
    }

    cartItems.innerHTML = "";

    let sum = 0;

    cart.forEach(item => {

        sum += item.price;

        cartItems.innerHTML += `
        <div class="card">

            <img src="${item.image || 'https://picsum.photos/300'}">

            <h3>${item.name}</h3>

            <h2>₹${item.price}</h2>

            <button onclick="removeItem('${item._id}')">
                Remove
            </button>

        </div>
        `;

    });

    total.innerText = sum;
}

function removeItem(id) {

    const index = cart.findIndex(item => item._id === id);

    if (index > -1) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();

    // Home page cart count bhi update ho jayega
    window.dispatchEvent(new Event("storage"));
}

loadCart();