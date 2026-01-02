const { PrismaClient } = require("@prisma/orders-client");
const prisma = new PrismaClient();

async function seedOrders() {
  const products = await prisma.product.createMany({
    data: [
      {
        name: "Laptop",
        description: "High performance laptop",
        price: 75000,
        stock: 10,
      },
      {
        name: "Phone",
        price: 30000,
        stock: 20,
      },
    ],
  });

  const laptop = await prisma.product.findFirst({
    where: { name: "Laptop" },
  });

  await prisma.order.create({
    data: {
      productId: laptop.id,
      quantity: 2,
      total: laptop.price * 2,
    },
  });

  console.log("Products & Orders seeded");
}

seedOrders()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
