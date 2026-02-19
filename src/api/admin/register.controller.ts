// backend/src/api/admin/register.controller.ts
import { z } from 'zod'
import { prisma } from '../../lib/prisma'
import { hash } from '../../lib/hash'
import { ok, fail } from '../../utils/response'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
})

export async function adminRegister(body: unknown) {
  const { name, email, password } = schema.parse(body)

  const exists = await prisma.admin.findUnique({ where: { email } })
  if (exists) return fail('Admin already exists')

  const passwordHash = await hash(password)

  const admin = await prisma.admin.create({
    data: {
      name,
      email,
      passwordHash,
    },
  })

  return ok({
    id: admin.id,
    name: admin.name,
    email: admin.email,
  })
}
