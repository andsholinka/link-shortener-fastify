const fp = require("fastify-plugin");
const jwt = require("@fastify/jwt");

module.exports = fp(async (fastify) => {
  fastify.register(jwt, {
    secret: "super-secret",
  });

  fastify.decorate("authenticate", async (request, reply) => {
    await request.jwtVerify();
  });
});
