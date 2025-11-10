const express = require("express");
const router = express.Router();
const MenuItem = require("../models/MenuItem");

// Get all menu items
router.get("/", async (req, res) => {
    try {
        const items = await MenuItem.find();
        res.json(items);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

// Add new menu item
router.post("/", async (req, res) => {
    const { name, description, price, category } = req.body;

    if (!name || !description || price == null || !category) {
        return res.status(400).json({ success: false, error: "All fields are required" });
    }

    try {
        const newItem = new MenuItem({ name, description, price, category });
        await newItem.save();
        res.json({ success: true, item: newItem });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

// Delete menu item
router.delete("/:id", async (req, res) => {
    try {
        await MenuItem.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

module.exports = router;
