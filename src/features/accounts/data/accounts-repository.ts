import { prisma } from "@/lib/prisma";

export async function getAccountsForUser(userId: string) {
  return prisma.financialAccount.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      institution: true,
      name: true,
      accountType: true,
      currency: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}
