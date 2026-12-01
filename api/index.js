const app = require("../backend/src/app");
const { setupDatabase } = require("../backend/src/db");

let databaseReady;

module.exports = async (req, res) => {
  databaseReady ||= setupDatabase();
  await databaseReady;

  if (req.url.startsWith("/api/p/")) req.url = req.url.slice(4);
  return app(req, res);
};
