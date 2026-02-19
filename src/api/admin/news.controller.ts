import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

const addSchema = z.object({
  title: z.string().min(2),
  link: z.string().url(),
  tag: z.string().min(1),
  isActive: z.boolean().optional().default(true),
});

export async function addNews(body: unknown) {
  const { title, link, tag, isActive } = addSchema.parse(body);
  const news = await prisma.news.create({ data: { title, link, tag, isActive: !!isActive } });
  return ok(news);
}

const updateSchema = z.object({
  id: z.number().int(),
  title: z.string().min(2).optional(),
  link: z.string().url().optional(),
  tag: z.string().optional(),
  isActive: z.boolean().optional(),
});

export async function updateNews(body: unknown) {
  const { id, ...rest } = updateSchema.parse(body);
  const updated = await prisma.news.update({ where: { id }, data: rest });
  return ok(updated);
}

export async function getAdminNews() {
  const rows = await prisma.news.findMany({ orderBy: { createdAt: 'desc' } });
  return ok(rows);
}

// --- THIS IS THE NEW FUNCTION YOU ADDED ---
export async function getAdminNewsById(newsId: number) {
  if (isNaN(newsId)) {
    return { success: false, message: 'Invalid ID provided.' };
  }

  const newsItem = await prisma.news.findUnique({
    where: {
      id: newsId,
    },
  });

  if (!newsItem) {
    return { success: false, message: 'News item not found.' };
  }

  return ok(newsItem);
}
// --- END OF NEW FUNCTION ---

export async function getPublicNews() {
  const rows = await prisma.news.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
  });
  return ok(rows);
}

export async function deleteNews(id: number) {
  await prisma.news.delete({ where: { id } });
  return ok({ id });
}