# Seed script plan (minimal)

This repo currently has only the Prisma schema. A minimal seed should create:

1. **Users (staff)**
   - 1 admin user (email + role ADMIN)
   - 1 staff user (role STAFF)

2. **Menu categories**
   - A few categories with `sortOrder` (e.g., "Mains", "Sides", "Drinks")

3. **Menu items**
   - 2–5 items per category with `priceCents`

4. **Modifier groups + options**
   - Example groups:
     - "Spice level" (min 0 max 1)
     - "Add-ons" (min 0 max 3)
   - Options per group (some with `priceDeltaCents`)

5. **Attach modifier groups to items**
   - Create `MenuItemModifierGroup` rows with `sortOrder`

6. *(Optional)* **Example order data**
   - One order in status PLACED with:
     - 1–2 order items
     - corresponding `OrderItemModifier` rows
     - an initial `OrderStatusEvent` from null -> PLACED

## Suggested implementation

- Create `packages/db/prisma/seed.ts` using `@prisma/client`.
- Use `upsert` for idempotency (by email for users; by name for categories/groups/options).
- Consider setting `DATABASE_URL="file:./dev.db"` in an env file for local dev.

## Prisma commands (typical)

- `npx prisma generate`
- `npx prisma migrate dev --name init`
- `npx prisma db seed`
