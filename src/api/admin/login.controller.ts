import { z } from "zod"
import { prisma } from "../../lib/prisma"
import { compare } from "../../lib/hash"
import { signAdminToken } from "../../lib/jwt"
import { ok, fail } from "../../utils/response"

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export async function adminLogin(body: any) {
  const { email, password } = schema.parse(body)

  // 🔒 allow only specific admins
  const allowedAdmins = [
    "admin@josaahelp123.com",
    "owner@josaahelp.in",
  ]

  if (!allowedAdmins.includes(email)) {
    return fail("Access denied")
  }

  const admin = await prisma.admin.findUnique({ where: { email } })
  if (!admin) return fail("Invalid credentials")

  const valid = await compare(password, admin.passwordHash)
  if (!valid) return fail("Invalid credentials")

  const token = await signAdminToken({
    id: admin.id,
    role: "ADMIN",
  })

  return ok({
    token,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
    },
  })
}
