const { pool } = require("../../../shared/database/mysql");

function mapUser(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    nome: row.nome,
    email: row.email,
    idade: row.idade,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function createUser(userData) {
  const [result] = await pool.execute(
    "INSERT INTO users (nome, email, idade) VALUES (?, ?, ?)",
    [userData.nome, userData.email, userData.idade ?? null],
  );

  return findUserById(result.insertId);
}

async function listUsers() {
  const [rows] = await pool.execute(
    "SELECT id, nome, email, idade, created_at, updated_at FROM users ORDER BY id",
  );

  return rows.map(mapUser);
}

async function findUserById(id) {
  const [rows] = await pool.execute(
    "SELECT id, nome, email, idade, created_at, updated_at FROM users WHERE id = ?",
    [id],
  );

  return mapUser(rows[0]);
}

async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, nome, email, idade, created_at, updated_at FROM users WHERE email = ?",
    [email],
  );

  return mapUser(rows[0]);
}

async function updateUser(id, userData) {
  const [result] = await pool.execute(
    "UPDATE users SET nome = ?, email = ?, idade = ? WHERE id = ?",
    [userData.nome, userData.email, userData.idade ?? null, id],
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return findUserById(id);
}

async function deleteUser(id) {
  const [result] = await pool.execute("DELETE FROM users WHERE id = ?", [id]);

  return result.affectedRows > 0;
}

module.exports = {
  createUser,
  listUsers,
  findUserById,
  findUserByEmail,
  updateUser,
  deleteUser,
};
