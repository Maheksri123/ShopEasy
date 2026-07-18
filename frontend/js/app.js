const productsContainer = document.getElementById("productsContainer");
const searchBox = document.getElementById("searchBox");

let allProducts = [];

// Display Products
function displayProducts(products) {

    productsContainer.innerHTML = "";

    if (products.length === 0) {
        productsContainer.innerHTML = "<h2>No products found.</h2>";
        return;
    }

    products.forEach(product => {

        productsContainer.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="addToCart('${product.name}', ${product.price})">
                    Add to Cart
                </button>
            </div>
        `;

    });

}

// Load Products
async function loadProducts() {

    try {

        const response = await fetch("http://localhost:5000/api/products");

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {

        console.log(error);

        productsContainer.innerHTML = "<h2>Failed to load products.</h2>";

    }

}

// Search Products
if (searchBox) {

    searchBox.addEventListener("keyup", () => {

        const keyword = searchBox.value.toLowerCase();

        const filteredProducts = allProducts.filter(product =>
            product.name.toLowerCase().includes(keyword)
        );

        displayProducts(filteredProducts);

    });

}

loadProducts();