const mysql = require("mysql2/promise");
const env = require("../../config/env");

const pool = mysql.createPool({
  host: env.mysql.host,
  port: env.mysql.port,
  user: env.mysql.user,
  password: env.mysql.password,
  database: env.mysql.database,
  connectTimeout: 10000,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function connectMySQL(maxRetries = 15, delayMs = 2000) {
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    let connection;

    try {
      connection = await pool.getConnection();
      await connection.query("SELECT 1");
      console.log("MySQL conectado com sucesso.");
      return;
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      console.log(
        `MySQL indisponivel (tentativa ${attempt}/${maxRetries}). Nova tentativa em ${delayMs / 1000}s...`,
      );
      await wait(delayMs);
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }
}

async function closeMySQL() {
  await pool.end();
}

module.exports = {
  pool,
  connectMySQL,
  closeMySQL,
};
