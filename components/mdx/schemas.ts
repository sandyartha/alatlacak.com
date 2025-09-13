import { z } from "zod";

export const YouTubeSchema = z.object({
  id: z.union([z.string(), z.number()]).optional(),
  image: z.string().optional(),
  image_src: z.string().optional(),
  name: z.string().optional(),
  full_name: z.string().optional(),
  followers_count: z.number().optional(),
  followers: z.number().optional(),
  subscribers_count: z.number().optional(),
  videos_count: z.number().optional(),
  videos: z.number().optional(),
  views_count: z.number().optional(),
  views: z.number().optional(),
  date: z.string().optional(),
});
export type YouTubeRaw = z.infer<typeof YouTubeSchema>;

export const TiktokSchema = z.object({
  full_name: z.string().optional(),
  name: z.string().optional(),
  image: z.string().optional(),
  image_src: z.string().optional(),
  followers_count: z.number().optional(),
  followers: z.number().optional(),
  likes_count: z.number().optional(),
  likes: z.number().optional(),
  following_count: z.number().optional(),
  following: z.number().optional(),
});
export type TiktokRaw = z.infer<typeof TiktokSchema>;

export const InstagramSchema = z.object({
  full_name: z.string().optional(),
  name: z.string().optional(),
  image: z.string().optional(),
  image_src: z.string().optional(),
  followers_count: z.number().optional(),
  followers: z.number().optional(),
  posts_count: z.number().optional(),
  posts: z.number().optional(),
});
export type InstagramRaw = z.infer<typeof InstagramSchema>;
