const AppError = require("../../../shared/errors/AppError");
const userRepository = require("../repositories/userRepository");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseUserId(idParam) {
  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID de usuario invalido.", 400);
  }

  return id;
}

function validateUserData(userData) {
  if (typeof userData.nome !== "string" || userData.nome.trim().length === 0) {
    throw new AppError("Nome e obrigatorio.", 400);
  }

  if (
    typeof userData.email !== "string" ||
    !EMAIL_REGEX.test(userData.email.trim())
  ) {
    throw new AppError("Email invalido.", 400);
  }

  if (userData.idade !== undefined && userData.idade !== null) {
    if (!Number.isInteger(userData.idade) || userData.idade < 0) {
      throw new AppError("Idade deve ser um inteiro maior ou igual a zero.", 400);
    }
  }
}

function normalizeUserData(userData) {
  return {
    nome: userData.nome.trim(),
    email: userData.email.trim().toLowerCase(),
    idade: userData.idade ?? null,
  };
}

async function createUser(userData) {
  validateUserData(userData);

  const normalizedData = normalizeUserData(userData);
  const userWithSameEmail = await userRepository.findUserByEmail(
    normalizedData.email,
  );

  if (userWithSameEmail) {
    throw new AppError("Email ja cadastrado.", 409);
  }

  return userRepository.createUser(normalizedData);
}

async function listUsers() {
  return userRepository.listUsers();
}

async function getUserById(idParam) {
  const id = parseUserId(idParam);
  const user = await userRepository.findUserById(id);

  if (!user) {
    throw new AppError("Usuario nao encontrado.", 404);
  }

  return user;
}

async function updateUser(idParam, userData) {
  const id = parseUserId(idParam);
  const currentUser = await userRepository.findUserById(id);

  if (!currentUser) {
    throw new AppError("Usuario nao encontrado.", 404);
  }

  const mergedData = {
    nome: userData.nome ?? currentUser.nome,
    email: userData.email ?? currentUser.email,
    idade: userData.idade !== undefined ? userData.idade : currentUser.idade,
  };

  validateUserData(mergedData);

  const normalizedData = normalizeUserData(mergedData);

  if (normalizedData.email !== currentUser.email) {
    const userWithSameEmail = await userRepository.findUserByEmail(
      normalizedData.email,
    );

    if (userWithSameEmail) {
      throw new AppError("Email ja cadastrado.", 409);
    }
  }

  return userRepository.updateUser(id, normalizedData);
}

async function deleteUser(idParam) {
  const id = parseUserId(idParam);
  const wasDeleted = await userRepository.deleteUser(id);

  if (!wasDeleted) {
    throw new AppError("Usuario nao encontrado.", 404);
  }
}

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deleteUser,
};
