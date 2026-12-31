import { z } from 'astro/zod';
import listing from './projects.json';
import homeData from './home.json';
import { projectSchema, richText, text } from './content';

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const files = import.meta.glob('./projects-*.json', { eager: true, import: 'default' });

export const projects = Object.entries(files).map(([file, data]) => {
  const slug = slugSchema.parse(file.replace(/^\.\/projects-|\.json$/g, ''));
  const result = projectSchema.safeParse(data);
  if (!result.success) throw new Error(file + ': ' + result.error.message);
  const project = result.data;
  const images = project.blocks.flatMap(b => b.type === 'figure' ? b.images : []);
  if (project.presentation) images.push(project.presentation.preview);
  const cover = images.find(image => image.file === project.cover);
  if (project.cover && !cover) throw new Error(file + ': cover must reference a project image');
  return { ...project, slug, url: '/projects/' + slug + '/', cover };
});
export type Project = typeof projects[number];

const bySlug = new Map(projects.map(project => [project.slug, project]));
function lookup(slug: string) {
  const project = bySlug.get(slug);
  if (!project) throw new Error('Unknown project: ' + slug);
  return project;
}

const sections = z.array(z.object({
  title: text, projects: z.array(slugSchema).min(1),
})).parse(listing);
export const groups = sections.map(section => ({
  title: section.title, cards: section.projects.map(lookup),
}));
const listed = sections.flatMap(section => section.projects);
if (listed.length !== projects.length || new Set(listed).size !== projects.length) {
  throw new Error('List each project exactly once in projects.json');
}

export const home = z.object({
  location: text, title: text, degree: text, intro: z.array(richText),
  featured: z.array(z.object({ slug: slugSchema, description: text })),
}).parse(homeData);
export const featured = home.featured.map(item => ({
  ...lookup(item.slug), description: item.description,
}));
