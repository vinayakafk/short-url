const express = require("express");
const urlRoute = require("./routes/url");
const { connectMongoDB } = require("./connection");
const URL = require("./models/url");

require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/url", urlRoute);

app.get("/:shortid", async (req, res) => {
  try {
    const shortID = req.params.shortid;

    const entry = await URL.findOneAndUpdate(
      { shortid: shortID },
      {
        $push: {
          clickTime: { timestamp: Date.now() },
        },
      },
      { returnDocument: "after" },
    );

    if (!entry) {
      return res.status(404).send("Short URL not found");
    }

    return res.redirect(entry.orignalUrl);
  } catch (err) {
    console.log(err);
    return res.status(500).send("Something went wrong");
  }
});

connectMongoDB(process.env.MDB_URL)
  .then(() => {
    console.log("Mongo Connected");

    app.listen(PORT, () => {
      console.log(`Server is connected at port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting Mongo", err);
  });
