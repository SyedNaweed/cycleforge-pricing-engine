const express = require("express");

const {
  createConfiguration,
  getConfigurations,
  getConfigurationPrice,
  deleteConfiguration,
} = require("../controllers/configurationController");

const router = express.Router();

router.post("/", createConfiguration);
router.get("/", getConfigurations);
router.get("/:id/price", getConfigurationPrice);
router.delete("/:id", deleteConfiguration);

module.exports = router;