/**
 * Here you need use zod por validate your user schema
 *
 * For example:
 *  when name is required and must be a string
 *  validate email is required and must be a valid email
 *  validate password is required and must be at least 8 characters long
 */

import { object, string, email } from "zod";

export const userSchema: any = object({
  name: string({ error: "Name is required" }),
  email: email({ error: "Not valid email address" }),
  password: string({ error: "Password is required" }).min(
    8,
    "Password must be at leat 8 characters long",
  ),
});
