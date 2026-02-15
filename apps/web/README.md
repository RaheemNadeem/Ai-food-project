# Sultan Food (Web)

Minimal Next.js (App Router) + TypeScript + Tailwind scaffold.

## Routes

- `/` menu
- `/cart`
- `/checkout`
- `/order/[token]`
- `/staff/login`
- `/staff/orders`

## Run

```bash
cd apps/web
npm install
npm run dev
```

Notes:
- Orders + staff auth are stored in `localStorage` (demo only).
- Staff password: `admin`.
