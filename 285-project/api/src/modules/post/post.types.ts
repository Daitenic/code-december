import z from "zod";

export const postSchema = z.object({
  id: z.number(),
  PostTitle: z.string(),
  likes: z.number(),
  date: z.date(),
  userName: z.string(),
  text: z.string()  
});

export const userRegisterSchema = userSchema.omit({ id: true });
export const userAuthSchema = userSchema.pick({ email: true, password: true });
export const userTokenSchema = z.object({ token: z.string() });

export const 

export type UserType = z.infer<typeof userSchema>;
export type UserRegisterType = z.infer<typeof userRegisterSchema>;
export type UserAuthType = z.infer<typeof userAuthSchema>;
export type UserTokenType = z.infer<typeof userTokenSchema>;