import bcrypt from "bcrypt";
import { prisma } from "./db";

async function main() {
  const hashedPassword = await bcrypt.hash("Test@123", 10);
  const userSeed = [
    {
      name: "Super Admin",
      email: "superadmin@gmail.com",
      password: hashedPassword,
    },
    {
      name: "Test User",
      email: "user1@gmail.com",
      password: hashedPassword,
    },
    {
      name: "Test User",
      email: "user2@gmail.com",
      password: hashedPassword,
    },
  ];
  try {
    await prisma.user.createMany({
      data: userSeed.map((user) => ({
        name: user.name,
        email: user.email,
        password: user.password,
      })),
      skipDuplicates: true,
    });

    console.log("Seed successful:");
  } catch (error) {
    console.log(error, "seed error");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
