import { z } from "zod";
type SortBy = z.infer<typeof sortSchema>;

type Direction = z.infer<typeof directionSchema>;

type TransactionStatus = z.infer<typeof statusSchema>;

type TransactionQuery = z.infer<typeof transactionQuerySchema>;

export const sortSchema = z
  .enum(["date", "amount"])
  .default("date")
  .catch("date");
export const directionSchema = z
  .enum(["asc", "desc"])
  .default("desc")
  .catch("desc");
export const statusSchema = z
  .enum(["Completed", "Pending", "Failed", "All"])
  .default("All")
  .catch("All");
export const pageSchema = z.coerce
  .number()
  .int()
  .positive()
  .default(1)
  .catch(1);
export const pageSizeSchema = z.coerce
  .number()
  .int()
  .positive()
  .max(100)
  .default(5)
  .catch(5);
export const urlSearchSchema = z.string().trim().default("");
export const transactionQuerySchema = z.object({
  page: pageSchema,
  pageSize: pageSizeSchema,
  search: urlSearchSchema,
  status: statusSchema,
  sortBy: sortSchema,
  direction: directionSchema,
});
