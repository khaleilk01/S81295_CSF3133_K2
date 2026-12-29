// Cart state array
let cart = [];

const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const toastMsgEl = document.getElementById("toastMsg");
const toastEl = document.getElementById("cartToast");
const clearCartBtn = document.getElementById("clearCart");

const bsToast = new bootstrap.Toast(toastEl);

// Update cart badge, modal list, and total price
function renderCart() {
    cartCountEl.textContent = cart.length;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
        cartTotalEl.textContent = "0.00";
        return;
    }

    let html = "";
    let total = 0;

    cart.forEach(function (item) {
        total += item.price;
        html += '<li class="list-group-item d-flex justify-content-between align-items-center">' +
            item.name + '<span>RM ' + item.price.toFixed(2) + '</span></li>';
    });

    cartItemsEl.innerHTML = html;
    cartTotalEl.textContent = total.toFixed(2);
}

// Listen for clicks on all "Add to Cart" buttons
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const name = btn.getAttribute("data-name");
        const price = parseFloat(btn.getAttribute("data-price"));

        cart.push({ name: name, price: price });
        renderCart();

        toastMsgEl.textContent = name + " added to cart!";
        bsToast.show();
    });
});

// Clear cart button inside modal
clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
});