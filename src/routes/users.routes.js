const express = require('express');
const router = express.Router();
const prisma = require('../db/usersClient');

router.post('/', async (req, res) => {
  const { email, name } = req.body;
  const user = await prisma.user.create({
    data: { email, name },
  });
  res.json(user);
});

router.get('/', async (req, res) => {
  const users = await prisma.user.findMany({
    include: { posts: true },
  });
  res.json(users);
});

module.exports = router;
