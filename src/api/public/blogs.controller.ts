import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok, fail } from '../../utils/response';

// Gets ALL active blogs
export async function getAllBlogs() { // Renamed for clarity
  const blogs = await prisma.blog.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
  });
  return ok(blogs);
}

// Gets the 3 latest active blogs
export async function getLatestBlogs() {
  const blogs = await prisma.blog.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
    take: 3,
  });
  return ok(blogs);
}

const idSchema = z.object({ id: z.number().int() });

// Gets a SINGLE active blog by its ID
export async function getPublicBlog(query: unknown) { // Renamed for clarity
  const { id } = idSchema.parse(query);
  const blog = await prisma.blog.findUnique({ where: { id } });

  // Will fail if blog doesn't exist OR is not active
  if (!blog || !blog.isActive) return fail('Blog not found');

  return ok(blog);
}