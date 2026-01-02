//src/db/usersClient.js
const { PrismaClient } = require('@prisma/users-client');

const prismaUsers = new PrismaClient();

module.exports = prismaUsers;
