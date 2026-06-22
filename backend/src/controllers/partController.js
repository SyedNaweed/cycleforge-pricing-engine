const Part = require("../models/Part");

// GET ALL PARTS
exports.getParts = async (req, res) => {
  try {
    const parts = await Part.find();

    res.status(200).json(parts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET PART BY ID
exports.getPartById = async (req, res) => {
  try {
    const part = await Part.findById(req.params.id);

    if (!part) {
      return res.status(404).json({
        message: "Part not found",
      });
    }

    res.status(200).json(part);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE PART
exports.createPart = async (req, res) => {
  try {
    const { name, category, price } = req.body;

    const part = await Part.create({
      name,
      category,
      price,
    });

    res.status(201).json(part);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE PART
exports.updatePart = async (req, res) => {
  try {
    const part = await Part.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!part) {
      return res.status(404).json({
        message: "Part not found",
      });
    }

    res.status(200).json(part);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE PART
exports.deletePart = async (req, res) => {
  try {
    const part = await Part.findById(req.params.id);

    if (!part) {
      return res.status(404).json({
        message: "Part not found",
      });
    }

    await part.deleteOne();

    res.status(200).json({
      message: "Part deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};