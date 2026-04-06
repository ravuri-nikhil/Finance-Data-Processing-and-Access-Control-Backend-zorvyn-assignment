import { z } from "zod";

const optionalDateString = z
  .string()
  .optional()
  .refine(
    (value) => {
      if (!value) return true;
      return !Number.isNaN(new Date(value).getTime());
    },
    { message: "Invalid date format" }
  );

export const dashboardQuerySchema = z.object({
  query: z.object({
    fromDate: optionalDateString,
    toDate: optionalDateString,
    trendMonths: z
      .string()
      .optional()
      .refine(
        (value) => {
          if (!value) return true;
          const n = Number(value);
          return Number.isInteger(n) && n >= 1 && n <= 24;
        },
        { message: "trendMonths must be between 1 and 24" }
      ),
  }),
});
