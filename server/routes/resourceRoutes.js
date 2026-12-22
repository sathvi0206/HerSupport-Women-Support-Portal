const express = require("express");
const mongoose = require("mongoose");
const Resource = require("../models/Resource");
const requireAdmin = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.title = { $regex: String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    const resources = await Resource.find(filter).sort({ dateAdded: -1 });
    res.json({ resources });
  } catch {
    res.status(500).json({ message: "Could not fetch resources." });
  }
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid resource ID." });
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json({ resource });
  } catch {
    res.status(500).json({ message: "Could not fetch resource." });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    const { title, category, description, contactNumber = "", websiteLink = "" } = req.body;
    const resource = await Resource.create({ title, category, description, contactNumber, websiteLink });
    res.status(201).json({ message: "Resource created.", resource });
  } catch (error) {
    res.status(400).json({ message: error.message || "Could not create resource." });
  }
});

router.put("/:id", requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid resource ID." });
  try {
    const allowed = ["title", "category", "description", "contactNumber", "websiteLink"];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    const resource = await Resource.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json({ message: "Resource updated.", resource });
  } catch (error) {
    res.status(400).json({ message: error.message || "Could not update resource." });
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid resource ID." });
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json({ message: "Resource deleted." });
  } catch {
    res.status(500).json({ message: "Could not delete resource." });
  }
});

module.exports = router;
