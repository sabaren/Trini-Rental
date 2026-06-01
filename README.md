# TriniRental

A vacation property rental website for Trinidad. Property listings are managed by the owner and bookings are handled externally via Airbnb.

**Stack:** Next.js 14 · Tailwind CSS · Prisma · PostgreSQL · NextAuth.js

---

## Local Setup

### Prerequisites

- Node.js 18+
- PostgreSQL (running locally or a hosted instance such as [Neon](https://neon.tech) or [Supabase](https://supabase.com))

### 1. Clone and install dependencies

```bash
git clone https://github.com/sabaren/Trini-Rental.git
cd Trini-Rental
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Open `.env` and update each variable:

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/trini_rental?schema=public"

# Generate a random secret: openssl rand -base64 32
NEXTAUTH_SECRET="your-random-secret"

# Base URL of your local dev server
NEXTAUTH_URL="http://localhost:3000"

# Admin login credentials for /admin
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your-password"
```

### 3. Set up the database

Run migrations to create the schema:

```bash
npx prisma migrate dev --name init
```

### 4. Seed sample data (optional)

Loads 3 sample Trinidad properties so you have something to look at immediately:

```bash
npm run seed
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Pages

| URL | Description |
|---|---|
| `/` | Home page — hero, featured properties, CTA |
| `/listings` | Browse all properties (filterable by bedrooms) |
| `/listings/[id]` | Property detail page with Airbnb booking button |
| `/admin` | Protected dashboard — requires login |
| `/admin/login` | Admin login page |
| `/admin/listings/new` | Add a new property |
| `/admin/listings/[id]/edit` | Edit an existing property |

---

## Admin Panel

Navigate to [http://localhost:3000/admin](http://localhost:3000/admin). You will be redirected to the login page.

Sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values you set in `.env`.

From the dashboard you can:
- Add new properties (title, description, location, price, photos, amenities, Airbnb URL)
- Edit existing properties
- Delete properties
- Mark properties as featured (they appear on the home page)

---

## Useful Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Build for production |
| `npm run seed` | Seed the database with 3 sample properties |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:generate` | Regenerate Prisma client after schema changes |

---

## Deployment

The easiest way to deploy is [Vercel](https://vercel.com):

1. Push this repo to GitHub
2. Import it in Vercel
3. Set the same environment variables from `.env` in the Vercel dashboard
4. Vercel will run `npm run build` automatically

For the database, a free PostgreSQL instance from [Neon](https://neon.tech) or [Supabase](https://supabase.com) works well with Vercel.
