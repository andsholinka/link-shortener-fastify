const { register, login } = require("./auth.service");

module.exports = async function (fastify) {
  fastify.post("/register", async (req, reply) => {
    const { email, password } = req.body;
    await register(email, password);
    return { message: "Registered" };
  });

  fastify.post("/login", async (req) => {
    const { email, password } = req.body;
    const user = await login(email, password);

    if (!user) {
      return fastify.httpErrors.unauthorized();
    }

    const token = fastify.jwt.sign({
      userId: user._id,
      email: user.email,
    });

    return { token };
  });
};
