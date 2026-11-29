import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@ledgerline.local" },
    update: {},
    create: {
      id: "user_demo",
      email: "demo@ledgerline.local",
      name: "Ledgerline Demo",
    },
  });

  const accounts = [
    {
      id: "acc_1001",
      institution: "Chase",
      name: "Business Checking",
      accountType: "CHECKING" as const,
      accountNumberLast4: "4821",
      balance: "24580.7500",
      currency: "USD",
      connectionStatus: "CONNECTED" as const,
      lastSyncedAt: new Date("2026-10-14T14:30:00.000Z"),
    },
    {
      id: "acc_1002",
      institution: "Mercury",
      name: "Operating Savings",
      accountType: "SAVINGS" as const,
      accountNumberLast4: "9016",
      balance: "82500.0000",
      currency: "USD",
      connectionStatus: "CONNECTED" as const,
      lastSyncedAt: new Date("2026-10-14T14:25:00.000Z"),
    },
    {
      id: "acc_1003",
      institution: "American Express",
      name: "Business Credit",
      accountType: "CREDIT" as const,
      accountNumberLast4: "1138",
      balance: "-1240.5000",
      currency: "USD",
      connectionStatus: "NEEDS_ATTENTION" as const,
      lastSyncedAt: null,
    },
  ];

  for (const account of accounts) {
    await prisma.financialAccount.upsert({
      where: { id: account.id },
      update: {
        ...account,
        userId: user.id,
      },
      create: {
        ...account,
        userId: user.id,
      },
    });
  }

  console.log(`Seeded demo user: ${user.email}`);
  console.log(`Seeded ${accounts.length} accounts.`);
}

main()
  .catch((error: unknown) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
