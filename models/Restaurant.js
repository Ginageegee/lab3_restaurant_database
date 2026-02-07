const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
    address: {
        building: String,
        street: String,
        zipcode: String
    },
    borough: String,
    cuisines: String,
    name: String,
    restaurant_id: String,
    city: String
});

module.exports = mongoose.model("Restaurant", RestaurantSchema);
