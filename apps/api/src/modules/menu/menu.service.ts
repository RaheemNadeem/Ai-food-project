import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '../../prisma';

export type MenuCategory = { id: string; name: string; sortOrder: number; isActive: boolean };
export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  isActive: boolean;
  imageUrl: string | null;
  modifierGroupIds: string[];
};
export type ModifierOption = { id: string; name: string; priceDelta: number; isActive: boolean };
export type ModifierGroup = {
  id: string;
  name: string;
  minSelect: number;
  maxSelect: number;
  required: boolean;
  options: ModifierOption[];
};

@Injectable()
export class MenuService {
  private readonly currency = 'USD';

  async getRestaurant(restaurantId: string) {
    // MVP: single restaurant instance. Later: RestaurantSettings table.
    return {
      id: restaurantId,
      name: 'Sultan Food',
      timezone: 'America/Chicago',
      currency: this.currency,
      contact: { email: 'atifhaq65@gmail.com' },
      pickupOnly: true,
    };
  }

  getHours(_restaurantId: string) {
    return {
      prepTimeMinutes: 20,
      slotIntervalMinutes: 10,
      schedule: [],
      blackouts: [],
    };
  }

  async getMenu(_restaurantId: string) {
    const categories = await prisma.menuCategory.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });

    const itemsRaw = await prisma.menuItem.findMany({
      where: { isActive: true },
      orderBy: [{ createdAt: 'asc' }],
      include: {
        modifierGroups: true,
      },
    });

    const modifierGroupsRaw = await prisma.modifierGroup.findMany({
      where: { isActive: true },
      include: {
        options: { where: { isActive: true }, orderBy: { createdAt: 'asc' } },
      },
      orderBy: { createdAt: 'asc' },
    });

    const items: MenuItem[] = itemsRaw.map((i) => ({
      id: i.id,
      categoryId: i.categoryId,
      name: i.name,
      description: i.description ?? null,
      price: i.priceCents,
      currency: this.currency,
      isActive: i.isActive,
      imageUrl: null,
      modifierGroupIds: i.modifierGroups.map((mg) => mg.modifierGroupId),
    }));

    const modifierGroups: ModifierGroup[] = modifierGroupsRaw.map((g) => ({
      id: g.id,
      name: g.name,
      minSelect: g.minSelect,
      maxSelect: g.maxSelect,
      required: g.isRequired,
      options: g.options.map((o) => ({
        id: o.id,
        name: o.name,
        priceDelta: o.priceDeltaCents,
        isActive: o.isActive,
      })),
    }));

    return {
      categories,
      items,
      modifierGroups,
    };
  }

  // --- Staff mutations (DB-backed) ---
  async createCategory(input: { name: string; sortOrder: number; isActive: boolean }) {
    const cat = await prisma.menuCategory.create({ data: input });
    return cat;
  }

  async patchCategory(categoryId: string, patch: Partial<Omit<MenuCategory, 'id'>>) {
    const exists = await prisma.menuCategory.findUnique({ where: { id: categoryId } });
    if (!exists) throw new NotFoundException('Category not found');
    return prisma.menuCategory.update({ where: { id: categoryId }, data: patch });
  }

  async createItem(input: {
    categoryId: string;
    name: string;
    description?: string | null;
    price: number;
    isActive: boolean;
    modifierGroupIds?: string[];
  }) {
    const item = await prisma.menuItem.create({
      data: {
        categoryId: input.categoryId,
        name: input.name,
        description: input.description ?? null,
        priceCents: input.price,
        isActive: input.isActive,
      },
    });

    if (input.modifierGroupIds?.length) {
      await prisma.menuItemModifierGroup.createMany({
        data: input.modifierGroupIds.map((mgId) => ({
          menuItemId: item.id,
          modifierGroupId: mgId,
        })),
      });
    }

    return item;
  }

  async patchItem(itemId: string, patch: Partial<{ categoryId: string; name: string; description: string | null; price: number; isActive: boolean }>) {
    const exists = await prisma.menuItem.findUnique({ where: { id: itemId } });
    if (!exists) throw new NotFoundException('Item not found');
    return prisma.menuItem.update({
      where: { id: itemId },
      data: {
        categoryId: patch.categoryId,
        name: patch.name,
        description: patch.description ?? undefined,
        priceCents: patch.price,
        isActive: patch.isActive,
      },
    });
  }

  async createModifierGroup(input: { name: string; minSelect: number; maxSelect: number; required: boolean; isActive: boolean }) {
    return prisma.modifierGroup.create({
      data: {
        name: input.name,
        minSelect: input.minSelect,
        maxSelect: input.maxSelect,
        isRequired: input.required,
        isActive: input.isActive,
      },
    });
  }

  async addModifierOption(modifierGroupId: string, input: { name: string; priceDelta: number; isActive: boolean }) {
    const exists = await prisma.modifierGroup.findUnique({ where: { id: modifierGroupId } });
    if (!exists) throw new NotFoundException('Modifier group not found');
    return prisma.modifierOption.create({
      data: {
        groupId: modifierGroupId,
        name: input.name,
        priceDeltaCents: input.priceDelta,
        isActive: input.isActive,
      },
    });
  }

  async setItemModifierGroups(itemId: string, modifierGroupIds: string[]) {
    const exists = await prisma.menuItem.findUnique({ where: { id: itemId } });
    if (!exists) throw new NotFoundException('Item not found');

    await prisma.menuItemModifierGroup.deleteMany({ where: { menuItemId: itemId } });
    if (modifierGroupIds.length) {
      await prisma.menuItemModifierGroup.createMany({
        data: modifierGroupIds.map((mgId) => ({ menuItemId: itemId, modifierGroupId: mgId })),
      });
    }

    return { ok: true };
  }
}
