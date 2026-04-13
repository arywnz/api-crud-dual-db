const Product = require("../models/productModel");

function mapProduct(product) {
  if (!product) {
    return null;
  }

  return {
    id: String(product._id),
    nome: product.nome,
    preço: product.preço,
    categoria: product.categoria,
    estoque: product.estoque,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

async function createProduct(productData) {
  const product = await Product.create(productData);
  return mapProduct(product.toObject());
}

async function listProducts() {
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  return products.map(mapProduct);
}

async function findProductById(id) {
  const product = await Product.findById(id).lean();
  return mapProduct(product);
}

async function updateProduct(id, productData) {
  const product = await Product.findByIdAndUpdate(id, productData, {
    new: true,
    runValidators: true,
  }).lean();

  return mapProduct(product);
}

async function deleteProduct(id) {
  const product = await Product.findByIdAndDelete(id).lean();
  return mapProduct(product);
}

module.exports = {
  createProduct,
  listProducts,
  findProductById,
  updateProduct,
  deleteProduct,
};
