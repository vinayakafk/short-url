const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
  {
    shortid: {
      type: String,
      required: true,
      unique: true,
    },
    orignalUrl: {
      type: String,
      required: true,
      unique: true,
    },
    clickTime: [{ timestamp: { type: Number } }],
  },
  { timestamps: true },
);

const URL = mongoose.model("urls", urlSchema);

module.exports = URL;
