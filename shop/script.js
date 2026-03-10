const currToken = localStorage.getItem("token");
if (!currToken) {
  window.location.href = "/login.html";
}
let productList = [];
let searchTerm = "";
let selectedCategory = "all";
let selectedRating = 0;
let selectedPrices = [];

document.addEventListener("DOMContentLoaded", () => {
  async function getData() {
    const data = await fetch("https://fakestoreapi.com/products");
    const product = await data.json();
    return product;
  }

  async function getProduct() {
    productList = await getData();
    console.log(productList);
    renderProducts(productList);
    addToCart();
  }

  getProduct();

  function addToCart() {
    let cartData = JSON.parse(localStorage.getItem("cartData"));
    if (cartData === null) {
      cartData = [];
    }
    const addFunction = document.querySelectorAll(".add-to-cart");
    addFunction.forEach((ele) => {
      ele.addEventListener("click", () => {
        const cartItem = productList.find((e) => Number(ele.dataset.id) === e.id);
        let existingItem = cartData.find((e)=>e.id === cartItem.id)
        if(existingItem){
          existingItem.quantity += 1;
        }else{
          cartData.push({...cartItem,quantity:1});
        }
        localStorage.setItem("cartData", JSON.stringify(cartData));
      });
    });
  }

  function renderProducts(filteredProducts) {
    let container = document.getElementById("products");
    container.innerHTML = ``;
    filteredProducts.forEach((ele) => {
      container.innerHTML += `<div class = 'productList'> 
      <img src = "${ele.image}">
      <p>${ele.title}</p>
      <p>₹${ele.price}</p>
      <p>${ele.description}</p>
      <button class="add-to-cart" data-id = '${ele.id}'>Add To Cart</button>
      </div>`;
    });
  }

  function applyFilters() {
    let filtered = productList;

    // search filter
    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => {
        return product.category === selectedCategory;
      });
    }

    // rating filter
    if (selectedRating > 0) {
      filtered = filtered.filter(
        (product) => Math.floor(product.rating.rate) >= selectedRating,
      );
    }

    // price filter
    if (selectedPrices.length > 0) {
      filtered = filtered.filter((product) => {
        return selectedPrices.some((range) => {
          if (range === "0-25") return product.price <= 25;
          if (range === "25-50")
            return product.price > 25 && product.price <= 50;
          if (range === "50-100")
            return product.price > 50 && product.price <= 100;
          if (range === "100-100000") return product.price > 100;
        });
      });
    }

    renderProducts(filtered);
    addToCart();
  }

  const priceCheckboxes = document.querySelectorAll('[name="prange"]');
  priceCheckboxes.forEach((box) => {
    box.addEventListener("change", (e) => {
      const value = e.target.value;
      if (e.target.checked) {
        selectedPrices.push(value);
      } else {
        selectedPrices = selectedPrices.filter((v) => v !== value);
      }
      applyFilters();
    });
  });

  const searchReq = document.getElementById("searchInput");
  searchReq.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    applyFilters();
  });

  const rating = document.getElementById("ratingRange");
  rating.addEventListener("change", (e) => {
    selectedRating = Number(e.target.value);
    applyFilters();
  });

  const category = document.querySelectorAll(".filter");
  category.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      selectedCategory = e.target.dataset.category;
      applyFilters();
    });
  });
});
