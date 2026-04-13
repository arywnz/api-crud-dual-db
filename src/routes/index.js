const express = require("express");
const userRoutes = require("../modules/users/routes/userRoutes");
const productRoutes = require("../modules/products/routes/productRoutes");
const { pool } = require("../shared/database/mysql");
const { mongoose } = require("../shared/database/mongodb");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ mensagem: "API funcionando." });
});

router.get("/health", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");

    const mongoStatus =
      mongoose.connection.readyState === 1 ? "ok" : "indisponivel";
    const status = mongoStatus === "ok" ? "ok" : "parcial";

    res.status(status === "ok" ? 200 : 503).json({
      status,
      mysql: "ok",
      mongodb: mongoStatus,
    });
  } catch (error) {
    next(error);
  }
});

router.use("/users", userRoutes);
router.use("/products", productRoutes);

module.exports = router;
