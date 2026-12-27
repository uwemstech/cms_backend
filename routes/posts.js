const express = require("express");
const router = express.Router();
const { Post } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

// PUBLIC: Read all & single
router.get("/", async (req, res) => {
  const posts = await Post.findAll({ order: [["createdAt", "DESC"]] });
  res.json(posts);
});

router.get("/:id", async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// PROTECTED: Create, Update, Delete
router.post("/", verifyToken, async (req, res) => {
  const post = await Post.create(req.body);
  res.status(201).json(post);
});

router.put("/:id", verifyToken, async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  await post.update(req.body);
  res.json(post);
});

router.delete("/:id", verifyToken, async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  await post.destroy();
  res.json({ message: "Post deleted" });
});

module.exports = router;