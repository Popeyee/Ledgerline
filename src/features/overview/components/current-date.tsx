import { formatDate } from "@/lib/formatters";
import { connection } from "next/server";

export async function CurrentDate() {
  await connection();
  const day = new Date();
  const year = day.getFullYear();
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const today = String(day.getDate()).padStart(2, "0");
  return (
    <p className="text-sm text-muted-foreground">
      {formatDate(`${year}-${month}-${today}`)}
    </p>
  );
}
