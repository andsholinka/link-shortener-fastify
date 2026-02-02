const { createShortLink, findLink } = require("./link.service");

module.exports = async function (fastify) {
  fastify.post(
    "/",
    { preHandler: fastify.authenticate },
    async (req, reply) => {
      const { url, customCode } = req.body;

      try {
        const code = await createShortLink(url, req.user.userId, customCode);

        return {
          shortUrl: `http://localhost:3000/links/${code}`,
        };
      } catch (err) {
        return reply.code(400).send({
          message: err.message,
        });
      }
    },
  );

  fastify.get("/:code", async (req, reply) => {
    const link = await findLink(req.params.code);
    if (!link) return reply.code(404).send();
    reply.redirect(link.url);
  });
};
