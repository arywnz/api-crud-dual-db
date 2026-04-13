const AppError = require("../errors/AppError");

function errorHandler(error, req, res, next) {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      erro: error.message,
    });
  }

  if (error?.name === "ValidationError") {
    return res.status(400).json({
      erro: "Erro de validacao dos dados.",
      detalhes: error.message,
    });
  }

  if (error?.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      erro: "Registro duplicado.",
    });
  }

  console.error(error);

  return res.status(500).json({
    erro: "Erro interno do servidor.",
  });
}

module.exports = errorHandler;
