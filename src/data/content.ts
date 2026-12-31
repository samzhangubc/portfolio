import { z } from 'astro/zod';

export const text = z.string().trim().min(1);
const href = z.string().regex(/^(?:\/(?!\/)[\w/-]*\/|https:\/\/[^\s]+)$/);
const span = z.object({
  text: z.string().min(1),
  href: href.optional(),
  strong: z.boolean().optional(),
  em: z.boolean().optional(),
  code: z.boolean().optional(),
}).strict();
export const richText = z.union([text, z.array(z.union([z.string(), span])).min(1)]);
export type RichText = z.infer<typeof richText>;

const filename = z.string().regex(/^[\w-]+\.(png|webp|jpg)$/);
const image = z.object({ file: filename, alt: text }).strict();
export type FigureImage = z.infer<typeof image>;
export const blocks = z.array(z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), text }).strict(),
  z.object({ type: z.literal('paragraph'), content: richText }).strict(),
  z.object({
    type: z.literal('figure'), images: z.array(image).min(1),
    caption: text.optional(), compact: z.boolean().optional(),
  }).strict(),
  z.object({
    type: z.literal('table'), summary: text, columns: z.array(text).min(1),
    rows: z.array(z.array(z.string())).min(1),
  }).strict(),
])).min(1).refine(items => items.every(b =>
  b.type !== 'table' || b.rows.every(row => row.length === b.columns.length)
), 'Each row needs one cell per column');
export type Block = z.infer<typeof blocks>[number];

export const projectSchema = z.object({
  title: text, cardTitle: text.optional(), description: text, context: text,
  role: text, methods: z.array(text).min(1), outcome: text,
  period: text.optional(), teamSize: z.number().int().positive().optional(),
  status: text.optional(), cover: filename.optional(),
  presentation: z.object({
    file: z.string().regex(/^\/[\w-]+\.pdf$/),
    page: z.number().int().positive(), preview: image,
  }).strict().optional(),
  blocks,
}).strict();

export const skillsSchema = z.array(z.object({
  name: text,
  items: z.array(z.object({ label: text, href: href.optional() }).strict()).min(1),
}).strict());
