const Link = require("../../models/link.model");

const generateCode = () => Math.random().toString(36).substring(2, 8);

exports.createShortLink = async (url, ownerId, customCode) => {
  let code = customCode || generateCode();

  // cek apakah code sudah dipakai
  const exists = await Link.findOne({ code });
  if (exists) {
    throw new Error("Short code already in use");
  }

  const link = await Link.create({
    code,
    url,
    owner: ownerId,
  });

  return link.code;
};

exports.findLink = async (code) => {
  return Link.findOne({ code });
};
