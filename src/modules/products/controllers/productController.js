const productService = require("../services/productService");

async function createProduct(req, res, next) {
  try {
    const product = await productService.createProduct(req.body);

    res.status(201).json({
      mensagem: "Produto criado com sucesso.",
      dados: product,
    });
  } catch (error) {
    next(error);
  }
}

async function listProducts(req, res, next) {
  try {
    const products = await productService.listProducts();

    res.status(200).json({
      mensagem: "Produtos listados com sucesso.",
      dados: products,
    });
  } catch (error) {
    next(error);
  }
}

async function getProductById(req, res, next) {
  try {
    const product = await productService.getProductById(req.params.id);

    res.status(200).json({
      mensagem: "Produto encontrado.",
      dados: product,
    });
  } catch (error) {
    next(error);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);

    res.status(200).json({
      mensagem: "Produto atualizado com sucesso.",
      dados: product,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    await productService.deleteProduct(req.params.id);

    res.status(200).json({
      mensagem: "Produto removido com sucesso.",
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createProduct,
  listProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
