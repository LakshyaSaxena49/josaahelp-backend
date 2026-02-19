import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

export async function getSiteAccessLogs() {
  const rows = await prisma.siteAccess.findMany({ orderBy: { createAt: 'desc' }, take: 500 });
  return ok(rows);
}
