import bcrypt from 'bcryptjs';
import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const users = [
    { email: 'admin@nexusflow.ai', name: 'Avery Admin', role: Role.ADMIN, password: 'admin1234' },
    {
      email: 'operator@nexusflow.ai',
      name: 'Oscar Operator',
      role: Role.OPERATOR,
      password: 'operator1234',
    },
    {
      email: 'viewer@nexusflow.ai',
      name: 'Vera Viewer',
      role: Role.VIEWER,
      password: 'viewer1234',
    },
  ];

  for (const u of users) {
    const passwordHash = await bcrypt.hash(u.password, 10);
    await prisma.user.upsert({
      where: { email: u.email },
      update: { passwordHash, name: u.name, role: u.role, isActive: true },
      create: {
        email: u.email,
        passwordHash,
        name: u.name,
        role: u.role,
      },
    });
    console.log(`Seeded ${u.role.padEnd(8)} ${u.email} (password: ${u.password})`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
