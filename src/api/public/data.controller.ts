import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

export async function getGenders() {
  const list = await prisma.gender.findMany({ orderBy: { name: 'asc' } });
  return ok(list);
}

export async function getQuota() {
  const list = await prisma.quota.findMany({ orderBy: { code: 'asc' } });
  return ok(list);
}

export async function getSeatTypes() {
  const list = await prisma.seatType.findMany({ orderBy: { code: 'asc' } });
  return ok(list);
}
export async function getInstitutes() {
  const list = await prisma.institute.findMany({ orderBy: { name: 'asc' } });
  return ok(list);
}