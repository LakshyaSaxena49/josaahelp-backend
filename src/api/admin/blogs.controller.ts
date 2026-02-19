import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

// --- NEW SCHEMA FOR CREATING A BLOG ---
const addSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(2),
  image: z.string().url().nullable().optional(), // Image can be optional or null
  isActive: z.boolean().optional().default(true),
  shouldInNews: z.boolean().optional().default(false),
});

// --- NEW FUNCTION ---
export async function addBlog(body: unknown) {
  const data = addSchema.parse(body);
  const blog = await prisma.blog.create({ data });
  return ok(blog);
}

// --- THIS FUNCTION ALREADY EXISTS ---
const updateSchema = z.object({
  id: z.number().int(),
  title: z.string().min(2).optional(),
  image: z.string().url().nullable().optional(),
  description: z.string().min(2).optional(),
  isActive: z.boolean().optional(),
  shouldInNews: z.boolean().optional(),
});

// --- THIS FUNCTION ALREADY EXISTS ---
export async function updateBlog(body: unknown) {
  const { id, ...rest } = updateSchema.parse(body);
  const blog = await prisma.blog.update({ where: { id }, data: rest });
  return ok(blog);
}

// --- NEW FUNCTION ---
export async function getAdminBlogById(blogId: number) {
  if (isNaN(blogId)) {
    return { success: false, message: 'Invalid ID provided.' };
  }

  const blog = await prisma.blog.findUnique({
    where: { id: blogId },
  });

  if (!blog) {
    return { success: false, message: 'Blog not found.' };
  }
  return ok(blog);
}

// --- NEW FUNCTION ---
export async function deleteBlog(blogId: number) {
  if (isNaN(blogId)) {
    return { success: false, message: 'Invalid ID provided.' };
  }

  // prisma.delete will error if not found, which our asyncHandler will catch
  const deletedBlog = await prisma.blog.delete({
    where: { id: blogId },
  });

  return ok({ id: deletedBlog.id }); // Confirm which blog was deleted
}

// --- THIS FUNCTION ALREADY EXISTS ---
export async function getAdminBlogs() {
  const blogs = await prisma.blog.findMany({ orderBy: { createdAt: 'desc' } });
  return ok(blogs);
}

// --- THIS FUNCTION ALREADY EXISTS ---
export async function getPublicBlogs() {
  const blogs = await prisma.blog.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
  });
  return ok(blogs);
}