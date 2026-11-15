import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 旧 Gatsby の記事をそのまま読む。id = フォルダ名（旧 URL と同じ）
const info = defineCollection({
  loader: glob({ base: "./content/blog", pattern: "*/index.md", generateId: ({ entry }) => entry.split("/")[0] }),
  schema: z.object({
    title: z.string(), // 出演は【DJ】/【LIVE】をタイトルに書く
    date: z.coerce.date(),
    description: z.string().optional(),
    category: z.string(),
    who: z.array(z.string()).optional(), // 出演・関わったメンバー（dot nine / d0d1e / ryu）
  }),
});

export const collections = { info };
