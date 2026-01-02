//src/db/usersClient.js
const { PrismaClient } = require('@prisma/orders-client');

const prismaOrders = new PrismaClient();

module.exports = prismaOrders;
