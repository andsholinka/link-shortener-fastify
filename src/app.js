const Fastify = require("fastify");
const jwtPlugin = require("./plugins/jwt");
const mongoPlugin = require("./plugins/mongodb");

const authRoutes = require("./modules/auth/auth.route");
const linkRoutes = require("./modules/link/link.route");

const app = Fastify({ logger: true });

app.register(mongoPlugin);
app.register(jwtPlugin);

app.register(authRoutes, { prefix: "/auth" });
app.register(linkRoutes, { prefix: "/links" });

module.exports = app;
