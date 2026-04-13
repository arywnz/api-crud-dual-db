const app = require("./app");
const env = require("./config/env");
const { connectMySQL, closeMySQL } = require("./shared/database/mysql");
const {
  connectMongoDB,
  disconnectMongoDB,
} = require("./shared/database/mongodb");

async function startServer() {
  try {
    await connectMySQL();
    await connectMongoDB();

    app.listen(env.port, () => {
      console.log(`Servidor rodando na porta ${env.port}.`);
    });
  } catch (error) {
    console.error("Erro ao iniciar o servidor:", error.message);
    process.exit(1);
  }
}

async function shutdown() {
  console.log("Encerrando servidor...");
  await Promise.allSettled([closeMySQL(), disconnectMongoDB()]);
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

startServer();
