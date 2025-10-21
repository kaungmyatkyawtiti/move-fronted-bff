import * as z from "zod";

export const movieSchema = z.object({
  title: z
    .string()
    .nonempty({ message: "movie title is required" })
    .min(3, { message: "movie title min must be 2" }),
  director: z
    .object({
      name: z
        .string()
        .nonempty({ message: "director name is required" })
        .min(3, { message: "director name min must be 2" }),
      phoneNo: z
        .string()
        .nonempty({ message: "director phoneNo is required" })
        .min(3, { message: "director phoneNo min must be 2" }),
    }),
  year: z
    .coerce
    .number<number>()
    .refine((val) => val !== 0, {
      message: "year is required",
    })
    .positive({ message: "year must be positive number" })
    .int({ message: "year must be an integer" })
    .min(1800, { message: "year must be at least 1800" })
});

export type MovieFormValue = z.infer<typeof movieSchema>;
