import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Idempotent-ish seed: create admin if missing + a starter menu
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@sultanfood.local';

  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existing) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        role: 'ADMIN'
      }
    });
  }

  // Create a starter category + item (schema uses name/sortOrder/isActive)
  const cat = await prisma.menuCategory.create({
    data: { name: 'Popular', sortOrder: 1, isActive: true }
  }).catch(async () => {
    // If it already exists (seed ran before), just grab first category
    const first = await prisma.menuCategory.findFirst({ orderBy: { sortOrder: 'asc' } });
    return first;
  });

  if (cat) {
    const existsItem = await prisma.menuItem.findFirst({ where: { name: 'Chicken Shawarma Wrap', categoryId: cat.id } });
    if (!existsItem) {
      await prisma.menuItem.create({
        data: {
          name: 'Chicken Shawarma Wrap',
          description: 'Garlic sauce, pickles, fries, wrapped fresh.',
          priceCents: 899,
          isActive: true,
          categoryId: cat.id
        }
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
