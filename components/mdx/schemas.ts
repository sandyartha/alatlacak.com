import { z } from "zod";

const BaseSocialSchema = z.object({
  image: z.string().optional(),
  image_src: z.string().optional(),
  name: z.string().optional(),
  full_name: z.string().optional(),
  followers_count: z.number().optional(),
  followers: z.number().optional(),
});

export const YouTubeSchema = BaseSocialSchema.extend({
  id: z.union([z.string(), z.number()]).optional(),
  subscribers_count: z.number().optional(),
  videos_count: z.number().optional(),
  videos: z.number().optional(),
  views_count: z.number().optional(),
  views: z.number().optional(),
  date: z.string().optional(),
});
export type YouTubeRaw = z.infer<typeof YouTubeSchema>;

export const TiktokSchema = BaseSocialSchema.extend({
  likes_count: z.number().optional(),
  likes: z.number().optional(),
  following_count: z.number().optional(),
  following: z.number().optional(),
});
export type TiktokRaw = z.infer<typeof TiktokSchema>;

export const InstagramSchema = BaseSocialSchema.extend({
  posts_count: z.number().optional(),
  posts: z.number().optional(),
});
export type InstagramRaw = z.infer<typeof InstagramSchema>;
