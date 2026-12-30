const URL = require("../models/url.js");
const { nanoid } = require("nanoid");

async function handleGenerateShortid(req, res) {
  const body = req.body;
  const short = nanoid(8);
  if (!body.url) {
    return res.status(400).json({ message: "Please provide URL" });
  }
  await URL.create({
    shortid: short,
    orignalUrl: body.url,
    clickTime: [],
  });

  return res.json({ id: short });
}

module.exports = {
  handleGenerateShortid,
};
