const userService = require("../services/userService");

async function createUser(req, res, next) {
  try {
    const user = await userService.createUser(req.body);

    res.status(201).json({
      mensagem: "Usuario criado com sucesso.",
      dados: user,
    });
  } catch (error) {
    next(error);
  }
}

async function listUsers(req, res, next) {
  try {
    const users = await userService.listUsers();

    res.status(200).json({
      mensagem: "Usuarios listados com sucesso.",
      dados: users,
    });
  } catch (error) {
    next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await userService.getUserById(req.params.id);

    res.status(200).json({
      mensagem: "Usuario encontrado.",
      dados: user,
    });
  } catch (error) {
    next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const user = await userService.updateUser(req.params.id, req.body);

    res.status(200).json({
      mensagem: "Usuario atualizado com sucesso.",
      dados: user,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    await userService.deleteUser(req.params.id);

    res.status(200).json({
      mensagem: "Usuario removido com sucesso.",
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deleteUser,
};
