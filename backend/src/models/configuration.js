const mongoose = require("mongoose");

const configurationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    frame: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },

    tyre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },

    gearSet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },

    brake: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },

    seat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },

    handlebar: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Configuration",
  configurationSchema
);