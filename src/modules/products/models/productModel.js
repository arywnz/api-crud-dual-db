const { mongoose } = require("../../../shared/database/mongodb");

const productSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
    },
    preço: {
      type: Number,
      required: true,
      min: 0,
    },
    categoria: {
      type: String,
      default: null,
    },
    estoque: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

module.exports =
  mongoose.models.Product || mongoose.model("Product", productSchema);
