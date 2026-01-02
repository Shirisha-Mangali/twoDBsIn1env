const express = require("express");
const prisma = require("../db/usersClient");

const router = express.Router();

// GET all posts
router.get("/", async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { author: true },
  });
  res.json(posts);
});

// POST create post
router.post("/", async (req, res) => {
  const { title, content, authorId } = req.body;

  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId,
    },
  });

  res.status(201).json(post);
});

module.exports = router;
