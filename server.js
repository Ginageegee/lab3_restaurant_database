const express = require('express');
const mongoose = require('mongoose');
const restaurantRoutes = require('./routes/restaurants');
const Restaurant = require("./models/Restaurant");

const app = express();
app.use(express.json());

// MongoDB Atlas connection
mongoose.connect(
    "mongodb+srv://reginaslonimsky_db_user:R1WWWUmU8eEySqny@cluster0.4ljz0ea.mongodb.net/lab3_restaurant_database"
)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Routes
app.use('/restaurants', restaurantRoutes);

// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
