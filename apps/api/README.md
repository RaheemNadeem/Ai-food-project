# Sultan Food API (NestJS)

Minimal NestJS API scaffold for the routes in `company/API.md`.

## Run

```bash
cd apps/api
cp .env.example .env
npm install
npm run dev
# http://localhost:3001/v1
```

## Staff auth (JWT)

- `POST /v1/auth/staff/login` → returns `{ user, accessToken }`
- Use `Authorization: Bearer <accessToken>` on `/v1/admin/*` routes.

Default creds (override via `.env`):
- `STAFF_EMAIL=manager@resto.com`
- `STAFF_PASSWORD=password`
