import z from "zod";

export const postSchema = z.object({
  id: z.number(),
  PostTitle: z.string(),
  likes: z.number(),
  date: z.string(),
  userName: z.string(),
  text: z.string(),
});

export const postCreateSchema = postSchema.pick({
  PostTitle: true,
  text: true,
});

export const postUpdateSchema = postSchema
  .pick({
    PostTitle: true,
    text: true,
  })
  .partial();

export type PostType = z.infer<typeof postSchema>;
export type PostCreateType = z.infer<typeof postCreateSchema>;
export type PostUpdateType = z.infer<typeof postUpdateSchema>;