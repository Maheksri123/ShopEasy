const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/ShopEasyDB")
.then(async () => {

    console.log("MongoDB Connected");

    await Product.deleteMany();

    await Product.insertMany([

        {
            name: "Nike Running Shoes",
            price: 4999,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
            description: "Comfortable running shoes"
        },

        {
            name: "Apple Watch",
            price: 29999,
            image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9",
            description: "Smart fitness watch"
        },

        {
            name: "Laptop",
            price: 59999,
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
            description: "Powerful laptop"
        },

        {
            name: "Wireless Headphones",
            price: 3999,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
            description: "Noise cancelling headphones"
        },

        {
            name: "Backpack",
            price: 1999,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
            description: "Travel backpack"
        },

        {
            name: "Sunglasses",
            price: 1499,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
            description: "Stylish sunglasses"
        },

        {
            name: "Smartphone",
            price: 45999,
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
            description: "Latest smartphone"
        },

        {
            name: "Adidas Hoodie",
            price: 2499,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
            description: "Warm and comfortable hoodie"
        }

    ]);

    console.log("Products Added Successfully");

    mongoose.connection.close();

});