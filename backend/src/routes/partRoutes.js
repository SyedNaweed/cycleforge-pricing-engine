const express = require("express");

const {
  getParts,
  getPartById,
  createPart,
  updatePart,
  deletePart,
} = require("../controllers/partController");

const router = express.Router();

router.get("/", getParts);
router.get("/:id", getPartById);

router.post("/", createPart);

router.put("/:id", updatePart);

router.delete("/:id", deletePart);

module.exports = router;