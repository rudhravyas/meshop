let cartData = JSON.parse(localStorage.getItem("cartData")) || [];
let totalPrice = 0;

renderCart();

function renderCart() {
    const container = document.getElementById("cartItems");
    if(cartData.length === 0){
        container.innerHTML = "<h2>Your cart is empty 🛒</h2>";
        document.getElementById("totalPrice").innerText = "₹0";
        document.getElementById("totalItems").innerText = "0";
        return;
    }
  let html = "";

  cartData.forEach((item) => {
    html += `
      <div class="cart-item">

        <img src="${item.image}">

        <div class="item-info">
          <div class="item-title">${item.title}</div>
          <div class="item-price">₹${item.price}</div>
          <div class="quantity">Quantity: ${item.quantity}</div>
        </div>

        <button class="remove-btn" data-id="${item.id}">
          Remove
        </button>

      </div>
    `;
  });

  container.innerHTML = html;

  calculateTotal();
  removeItem(); 
}
function calculateTotal() {
  totalPrice = 0;
  let totalItems = 0;

  cartData.forEach((item) => {
    totalPrice += item.price * item.quantity;
    totalItems += item.quantity;
  });

  document.getElementById("totalPrice").innerText = `₹${totalPrice.toFixed(2)}`;
  document.getElementById("totalItems").innerText = totalItems;
}

function removeItem() {
  const buttons = document.querySelectorAll(".remove-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);

      cartData = cartData.filter((item) => item.id !== id);

      localStorage.setItem("cartData", JSON.stringify(cartData));

      renderCart(); 
    });
  });
}

const check = document.getElementById('checkOut');
check.addEventListener('click',()=>{
    if(totalPrice === 0){
        alert("Add products to cart before checkout");
    }else{
        localStorage.setItem("checkoutTotal", totalPrice);
        window.location.href = '../razorpay/index.html';
    }
})