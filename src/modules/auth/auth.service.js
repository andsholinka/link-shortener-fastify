const User = require("../../models/user.modal");
const { hashPassword } = require("../../utils/hash");

exports.register = async (email, password) => {
  return User.create({
    email,
    password: hashPassword(password),
  });
};

exports.login = async (email, password) => {
  return User.findOne({
    email,
    password: hashPassword(password),
  });
};
