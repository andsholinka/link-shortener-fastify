const crypto = require("crypto");

exports.hashPassword = (password) =>
  crypto.createHash("sha256").update(password).digest("hex");
