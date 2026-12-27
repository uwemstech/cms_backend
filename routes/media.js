const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { Media } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

const upload = multer({ storage: multer.memoryStorage() });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// PROTECTED: List all uploaded images
router.get("/", verifyToken, async (req, res) => {
  const files = await Media.findAll({ order: [["createdAt", "DESC"]] });
  res.json(files);
});

// PROTECTED: Upload image to Cloudinary & save URL
router.post("/upload", verifyToken, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Convert buffer to base64 data URI for Cloudinary upload
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;

    const result = await cloudinary.uploader.upload(dataURI, {
      folder: "client_cms",
      transformation: [
        { width: 1600, crop: "limit" }, // Caps max width at 1600px without enlarging small photos
        { quality: "auto", fetch_format: "auto" }, // Compresses file size or converts to WebP/AVIF
      ],
    });

    const savedMedia = await Media.create({
        fileName: req.file.originalname,
        cloudinaryKey: result.public_id, // <-- Match your new column name
        url: result.secure_url,
    });

    res.status(201).json(savedMedia);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PROTECTED: Delete image from Cloudinary & DB
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const media = await Media.findByPk(req.params.id);
    if (!media) return res.status(404).json({ error: "File not found" });

    await cloudinary.uploader.destroy(media.cloudinaryKey); // <-- Match your new column name
    await media.destroy();

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;