const mongoose = require("mongoose");

async function connectMongoDB(connect) {
  return mongoose.connect(connect);
}

module.exports = {
  connectMongoDB,
};
