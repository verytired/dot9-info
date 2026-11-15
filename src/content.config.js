import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 旧 Gatsby の記事をそのまま読む。id = フォルダ名（旧 URL と同じ）
const info = defineCollection({
  loader: glob({ base: "./content/blog", pattern: "*/index.md", generateId: ({ entry }) => entry.split("/")[0] }),
  schema: z.object({
    // 旧記事の「【DJ】」は who タグと重なるので表示では外す
    title: z.string().transform((t) => t.replace(/^【DJ】\s*/, "")),
    date: z.coerce.date(),
    description: z.string().optional(),
    category: z.string(),
    who: z.array(z.string()).optional(), // 出演・関わったメンバー（dot nine / d0d1e / ryu）
  }),
});

export const collections = { info };
