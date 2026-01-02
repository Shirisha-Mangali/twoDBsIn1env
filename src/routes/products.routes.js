const express = require("express");
const prisma = require("../db/ordersClient");

const router = express.Router();

// GET products
router.get("/", async (req, res) => {
  const products = await prisma.product.findMany({
    include: { orders: true },
  });
  res.json(products);
});

// POST product
router.post("/", async (req, res) => {
  const { name, description, price, stock } = req.body;

  const product = await prisma.product.create({
    data: { name, description, price, stock },
  });

  res.status(201).json(product);
});

module.exports = router;
