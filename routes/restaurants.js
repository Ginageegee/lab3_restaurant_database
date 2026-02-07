const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

// 1. Get restaurants by cuisine (all fields)
router.get("/cuisine/:cuisine", async (req, res) => {
    try {
        const cuisine = req.params.cuisine;

        const restaurants = await Restaurant.find({
            cuisine: cuisine
        });

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Get restaurants sorted by restaurant_id
router.get("/", async (req, res) => {
    try {
        const sortOrder = req.query.sortBy === "DESC" ? -1 : 1;

        const restaurants = await Restaurant.find(
            {},
            {
                _id: 1,
                cuisine: 1,
                name: 1,
                city: 1,
                restaurant_id: 1
            }
        ).sort({ restaurant_id: sortOrder });

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Delicatessen NOT in Brooklyn
router.get("/Delicatessen", async (req, res) => {
    try {
        const restaurants = await Restaurant.find(
            {
                cuisine: "Delicatessen",   // FIXED
                city: { $ne: "Brooklyn" }
            },
            {
                _id: 0,
                cuisine: 1,
                name: 1,
                city: 1
            }
        ).sort({ name: 1 }); // ascending order

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

