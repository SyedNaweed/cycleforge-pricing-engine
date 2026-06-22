const Configuration = require("../models/Configuration");

// CREATE CONFIGURATION
exports.createConfiguration = async (req, res) => {
  try {
    const configuration = await Configuration.create(req.body);

    res.status(201).json(configuration);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL CONFIGURATIONS
exports.getConfigurations = async (req, res) => {
  try {
    const configurations = await Configuration.find()
      .populate("frame")
      .populate("tyre")
      .populate("gearSet")
      .populate("brake")
      .populate("seat")
      .populate("handlebar");

    res.status(200).json(configurations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET CONFIGURATION PRICE
exports.getConfigurationPrice = async (req, res) => {
  try {
    const configuration = await Configuration.findById(req.params.id)
      .populate("frame")
      .populate("tyre")
      .populate("gearSet")
      .populate("brake")
      .populate("seat")
      .populate("handlebar");

    if (!configuration) {
      return res.status(404).json({
        message: "Configuration not found",
      });
    }

    const breakdown = [
      configuration.frame,
      configuration.tyre,
      configuration.gearSet,
      configuration.brake,
      configuration.seat,
      configuration.handlebar,
    ].map((part) => ({
      component: part.name,
      price: part.price,
    }));

    const totalPrice = breakdown.reduce(
      (sum, item) => sum + item.price,
      0
    );

    res.status(200).json({
      configuration: configuration.name,
      breakdown,
      totalPrice,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.deleteConfiguration = async (req, res) => {
  try {
    const deletedConfig = await Configuration.findByIdAndDelete(
      req.params.id
    );

    if (!deletedConfig) {
      return res.status(404).json({
        message: "Configuration not found",
      });
    }

    res.status(200).json({
      message: "Configuration deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};