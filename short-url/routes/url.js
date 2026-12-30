const express = require("express");
const mongoose = require("mongoose");
const { handleGenerateShortid } = require("../controllers/url.js");
const URL = require("../models/url.js");

const router = express.Router();

router.post("/", handleGenerateShortid);

module.exports = router;
