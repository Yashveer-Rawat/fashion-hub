let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Old cart data compatibility
cart = cart.map(function(item) {
    return {
        ...item,
        quantity: item.quantity || 1
    };
});

let cartButtons = document.querySelectorAll(".product-button");

let cartDisplay = document.querySelector("#cart-count");

let cartItems = document.querySelector("#cart-items");

let cartTotal = document.querySelector("#cart-total");


// Add Product To Cart

function addToCart(name, price) {

    let existingProduct = cart.find(function(item) {
        return item.name === name;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

}


// Normal Add To Cart Buttons

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let product = button.closest(".product-card");

        let name = product.querySelector("h3").textContent;

        let priceText = product.querySelector(".price").textContent;

        let price = Number(priceText.replace(/[^\d]/g, ""));

        addToCart(name, price);

    });

});


// Update Cart

function updateCart() {

    if (!cartItems || !cartTotal) return;

    let total = 0;

    let totalItems = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        totalItems += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </div>

                <p>Subtotal: ₹${subtotal}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>

        `;

    });

    if (cartDisplay) {
        cartDisplay.textContent = totalItems;
    }

    cartTotal.textContent = total;

    localStorage.setItem("cart", JSON.stringify(cart));

}


// Change Quantity

function changeQuantity(index, change) {

    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// Remove Product

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Initial Cart Update

updateCart();


// ================================
// 2. PRODUCT SEARCH
// ================================

let searchInput = document.querySelector("#search-input");

let searchButton = document.querySelector("#search-button");

let products = document.querySelectorAll(".product-card");


if (searchButton && searchInput) {

    searchButton.addEventListener("click", function() {

        let searchValue = searchInput.value.toLowerCase();

        products.forEach(function(product) {

            let productName = product.querySelector("h3").textContent.toLowerCase();

            if (productName.includes(searchValue)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

}


// ================================
// 3. CATEGORY FILTER
// ================================

let filterButtons = document.querySelectorAll(".filter-button");

let allProducts = document.querySelectorAll(".product-card");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let category = button.dataset.category;

        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        allProducts.forEach(function(product) {

            let productCategory = product.dataset.category;

            if (category === "all" || category === productCategory) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

});


let allCategoryButton = document.querySelector('[data-category="all"]');

if (allCategoryButton) {
    allCategoryButton.classList.add("active");
}


// ================================
// 4. WISHLIST SYSTEM
// ================================

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let wishlistButtons = document.querySelectorAll(".wishlist-button");

let wishlistItems = document.querySelector("#wishlist-items");


// Update Wishlist

function updateWishlist() {

    wishlistButtons.forEach(function(button) {

        let product = button.closest(".product-card");

        let productName = product.querySelector("h3").textContent;

        if (wishlist.includes(productName)) {

            button.textContent = "♥";

            button.classList.add("liked");

        } else {

            button.textContent = "♡";

            button.classList.remove("liked");

        }

    });

    renderWishlist();

}


// Wishlist Button Click

wishlistButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let product = button.closest(".product-card");

        let productName = product.querySelector("h3").textContent;

        if (wishlist.includes(productName)) {

            wishlist = wishlist.filter(function(item) {

                return item !== productName;

            });

        } else {

            wishlist.push(productName);

        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        updateWishlist();

    });

});


// Render Wishlist

function renderWishlist() {

    if (!wishlistItems) return;

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <p>Your wishlist is empty ❤️</p>
        `;

        return;

    }

    wishlist.forEach(function(productName) {

        let product = Array.from(
            document.querySelectorAll(".product-card")
        ).find(function(item) {

            return item.querySelector("h3").textContent === productName;

        });

        if (!product) return;

        let image = product.querySelector("img").src;

        let price = product.querySelector(".price").textContent;

        wishlistItems.innerHTML += `

            <div class="wishlist-card">

                <img src="${image}" alt="${productName}">

                <h3>${productName}</h3>

                <p class="wishlist-price">${price}</p>

                <button class="wishlist-add"
                    data-action="add"
                    data-name="${productName}">

                    Add to Cart

                </button>

                <button class="wishlist-remove"
                    data-action="remove"
                    data-name="${productName}">

                    Remove

                </button>

            </div>

        `;

    });

}


// Wishlist Add / Remove Click

if (wishlistItems) {

    wishlistItems.addEventListener("click", function(event) {

        let button = event.target.closest("button");

        if (!button) return;

        let productName = button.dataset.name;

        if (button.dataset.action === "remove") {

            wishlist = wishlist.filter(function(item) {

                return item !== productName;

            });

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            updateWishlist();

        }


        if (button.dataset.action === "add") {

            let product = Array.from(
                document.querySelectorAll(".product-card")
            ).find(function(item) {

                return item.querySelector("h3").textContent === productName;

            });

            if (!product) return;

            let priceText = product.querySelector(".price").textContent;

            let price = Number(priceText.replace(/[^\d]/g, ""));

            addToCart(productName, price);

        }

    });

}


updateWishlist();


// ================================
// 5. PRODUCT QUICK VIEW
// ================================

let quickViewButtons = document.querySelectorAll(".quick-view-button");

let quickViewModal = document.querySelector("#quick-view-modal");

let closePopup = document.querySelector("#close-popup");

let quickViewImg = document.querySelector("#quick-view-img");

let quickViewName = document.querySelector("#quick-view-name");

let quickViewRating = document.querySelector("#quick-view-rating");

let quickViewPrice = document.querySelector("#quick-view-price");

let quickAddButton = document.querySelector("#quick-add-button");

let selectedProduct = null;


// Open Quick View

quickViewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedProduct = button.closest(".product-card");

        let image = selectedProduct.querySelector("img").src;

        let name = selectedProduct.querySelector("h3").textContent;

        let rating = selectedProduct.querySelector(".product-rating").innerHTML;

        let price = selectedProduct.querySelector(".price").textContent;

        quickViewImg.src = image;

        quickViewImg.alt = name;

        quickViewName.textContent = name;

        quickViewRating.innerHTML = rating;

        quickViewPrice.textContent = price;

        quickViewModal.classList.add("active");

    });

});


// Close Popup

if (closePopup && quickViewModal) {

    closePopup.addEventListener("click", function() {

        quickViewModal.classList.remove("active");

    });


    // Click Outside Popup

    quickViewModal.addEventListener("click", function(event) {

        if (event.target === quickViewModal) {

            quickViewModal.classList.remove("active");

        }

    });

}


// Escape Key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && quickViewModal) {

        quickViewModal.classList.remove("active");

    }

});


// Add To Cart From Quick View

if (quickAddButton) {

    quickAddButton.addEventListener("click", function() {

        if (!selectedProduct) return;

        let name = selectedProduct.querySelector("h3").textContent;

        let priceText = selectedProduct.querySelector(".price").textContent;

        let price = Number(priceText.replace(/[^\d]/g, ""));

        addToCart(name, price);

        quickViewModal.classList.remove("active");

    });

}


// ================================
// FASHION HUB JAVASCRIPT COMPLETE
// ================================