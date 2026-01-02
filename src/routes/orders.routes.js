const express = require('express');
const router = express.Router();
const prisma = require('../db/ordersClient');

router.post('/', async (req, res) => {
  const product = await prisma.product.create({
    data: req.body,
  });
  res.json(product);
});

router.get('/', async (req, res) => {
  const products = await prisma.product.findMany({
    include: { orders: true },
  });
  res.json(products);
});

module.exports = router;
