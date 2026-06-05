let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = document.getElementById('cart-count');
    if (count) count.textContent = cart.length;
}

function addToCart(id, products) {
    const product = products.find(p => p.id === id);
    if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} Added to Cart!`);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    location.reload();
}

function viewBrand(brand) {
    window.location.href = `${brand.toLowerCase()}.html`;
}

function toggleCart() {
    window.location.href = "cart.html";
}

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.viewBrand = viewBrand;
window.toggleCart = toggleCart;
window.updateCartCount = updateCartCount;




function increaseQty(index) {
    cart[index].quantity = (cart[index].quantity || 1) + 1;

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function decreaseQty(index) {
    if ((cart[index].quantity || 1) > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1); // quantity 0 hone par remove
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

cart.push({
    ...product,
    quantity: 1
});

const existing = cart.find(item => item.id === product.id);

if (existing) {
    existing.quantity++;
} else {
    cart.push({
        ...product,
        quantity: 1
    });
}