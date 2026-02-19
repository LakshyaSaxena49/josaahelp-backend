import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

const schema = z.object({ ipAddress: z.string() });

export async function addSiteLog(body: unknown) {
  const { ipAddress } = schema.parse(body);
  const row = await prisma.siteAccess.create({ data: { ipAddress } });
  return ok(row);
}
