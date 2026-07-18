const user = JSON.parse(localStorage.getItem("user"));

const nav = document.querySelector("nav ul");

if (user && nav) {

    nav.innerHTML = `
        <li><a href="index.html">Home</a></li>
        <li><a href="products.html">Products</a></li>
        <li><a href="cart.html">Cart 🛒</a></li>
        <li><a href="#">👋 ${user.name}</a></li>
        <li><a href="#" onclick="logout()">Logout</a></li>
        <li><a href="contact.html">Contact</a></li>
    `;

}

function logout(){

    localStorage.removeItem("user");

    alert("Logged Out Successfully!");

    window.location.href="login.html";

}