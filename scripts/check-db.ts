import "dotenv/config";
import { prisma } from "../src/lib/prisma";

async function main() {
  await prisma.$connect();

  const userCount = await prisma.user.count();

  console.log("Database connection successful.");
  console.log(`User records: ${userCount}`);
}

main()
  .catch((error: unknown) => {
    console.error("Database check failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
