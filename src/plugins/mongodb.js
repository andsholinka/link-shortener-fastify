const fp = require("fastify-plugin");
const mongoose = require("mongoose");

module.exports = fp(async () => {
  await mongoose.connect(
    "mongodb+srv://sholinka2111_db_user:fPnQU8WCNbaGeCpy@cluster0.ovqxyib.mongodb.net/",
  );
  console.log("MongoDB connected");
});
