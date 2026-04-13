const mongoose = require("mongoose");
const env = require("../../config/env");

async function connectMongoDB() {
  await mongoose.connect(env.mongoUri);
  console.log("MongoDB conectado com sucesso.");
}

async function disconnectMongoDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = {
  mongoose,
  connectMongoDB,
  disconnectMongoDB,
};
