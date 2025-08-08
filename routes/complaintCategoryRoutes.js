const express = require("express");
const ComplaintCategory = require("../models/ComplaintCategory");
const router = express.Router();

// Create
router.post("/", async (req, res) => {
  try {
    const category = new ComplaintCategory(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get("/", async (req, res) => {
  try {
    const categories = await ComplaintCategory.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;