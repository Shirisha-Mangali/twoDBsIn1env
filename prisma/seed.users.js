const { PrismaClient } = require("@prisma/users-client");
const prisma = new PrismaClient();

async function seedUsers() {
  const users = await prisma.user.createMany({
    data: [
      { email: "admin@example.com", name: "Admin" },
      { email: "user1@example.com", name: "User One" },
    ],
  });

  const admin = await prisma.user.findFirst({
    where: { email: "admin@example.com" },
  });

  await prisma.post.createMany({
    data: [
      {
        title: "First Post",
        content: "Hello Prisma",
        published: true,
        authorId: admin.id,
      },
      {
        title: "Draft Post",
        authorId: admin.id,
      },
    ],
  });

  console.log(" Users & Posts seeded");
}

seedUsers()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
