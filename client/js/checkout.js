async function placeOrder() {

    const user = JSON.parse(localStorage.getItem("user"));
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!user) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    const address =
        document.getElementById("address").value + ", " +
        document.getElementById("city").value + ", " +
        document.getElementById("state").value + " - " +
        document.getElementById("pincode").value;

    const res = await fetch("http://localhost:5000/api/orders", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            user: user._id,

            products: cart.map(item => ({
                product: item._id,
                quantity: 1
            })),

            totalPrice,

            shippingAddress: address

        })

    });

    const data = await res.json();

    if (data.success) {

        alert("🎉 Order Placed Successfully!");

        localStorage.removeItem("cart");

        window.location.href = "success.html";

    } else {

        alert(data.message);

    }

}