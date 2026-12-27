const express = require("express");
const router = express.Router();
const { PageSection } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

// PUBLIC: Get all sections or a single section by key
router.get("/:sectionKey", async (req, res) => {
  try {
    const section = await PageSection.findOne({
      where: { sectionKey: req.params.sectionKey },
    });
    if (!section) return res.status(404).json({ error: "Section not found" });
    res.json(section);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PROTECTED: Create or update a section (upsert)
router.put("/:sectionKey", verifyToken, async (req, res) => {
  try {
    const { heading, subHeading, bodyText, imageUrl } = req.body;
    const { sectionKey } = req.params;

    const [section] = await PageSection.upsert({
      sectionKey,
      heading,
      subHeading,
      bodyText,
      imageUrl,
    });

    res.json(section);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;