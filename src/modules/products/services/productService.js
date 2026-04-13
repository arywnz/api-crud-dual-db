const mongoose = require("mongoose");
const AppError = require("../../../shared/errors/AppError");
const productRepository = require("../repositories/productRepository");

function parseProductId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("ID de produto invalido.", 400);
  }

  return id;
}

function validateProductData(productData) {
  if (
    typeof productData.nome !== "string" ||
    productData.nome.trim().length === 0
  ) {
    throw new AppError("Nome do produto e obrigatorio.", 400);
  }

  if (typeof productData.preço !== "number" || Number.isNaN(productData.preço)) {
    throw new AppError("Preço deve ser um numero valido.", 400);
  }

  if (productData.preço < 0) {
    throw new AppError("Preço nao pode ser negativo.", 400);
  }

  if (productData.categoria !== undefined && productData.categoria !== null) {
    if (typeof productData.categoria !== "string") {
      throw new AppError("Categoria deve ser texto.", 400);
    }
  }

  if (productData.estoque !== undefined && productData.estoque !== null) {
    if (!Number.isInteger(productData.estoque) || productData.estoque < 0) {
      throw new AppError("Estoque deve ser inteiro maior ou igual a zero.", 400);
    }
  }
}

function normalizeProductData(productData) {
  return {
    nome: productData.nome.trim(),
    preço: productData.preço,
    categoria:
      productData.categoria === undefined || productData.categoria === null
        ? null
        : productData.categoria.trim(),
    estoque: productData.estoque ?? 0,
  };
}

async function createProduct(productData) {
  validateProductData(productData);

  const normalizedData = normalizeProductData(productData);
  return productRepository.createProduct(normalizedData);
}

async function listProducts() {
  return productRepository.listProducts();
}

async function getProductById(idParam) {
  const id = parseProductId(idParam);
  const product = await productRepository.findProductById(id);

  if (!product) {
    throw new AppError("Produto nao encontrado.", 404);
  }

  return product;
}

async function updateProduct(idParam, productData) {
  const id = parseProductId(idParam);
  const currentProduct = await productRepository.findProductById(id);

  if (!currentProduct) {
    throw new AppError("Produto nao encontrado.", 404);
  }

  const mergedData = {
    nome: productData.nome ?? currentProduct.nome,
    preço: productData.preço ?? currentProduct.preço,
    categoria:
      productData.categoria !== undefined
        ? productData.categoria
        : currentProduct.categoria,
    estoque:
      productData.estoque !== undefined
        ? productData.estoque
        : currentProduct.estoque,
  };

  validateProductData(mergedData);

  const normalizedData = normalizeProductData(mergedData);
  return productRepository.updateProduct(id, normalizedData);
}

async function deleteProduct(idParam) {
  const id = parseProductId(idParam);
  const deletedProduct = await productRepository.deleteProduct(id);

  if (!deletedProduct) {
    throw new AppError("Produto nao encontrado.", 404);
  }
}

module.exports = {
  createProduct,
  listProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
