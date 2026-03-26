# Setup Guide — Co wypełnić po sklonowaniu szablonu

Po sklonowaniu tego szablonu do nowego projektu przejdź przez poniższe kroki **w podanej kolejności**.

---

## Krok 1 — `package.json`

Zmień nazwę aplikacji:

```json
{
  "name": "my-app",   ← zmień na nazwę projektu, np. "crm-dashboard"
  ...
}
```

> Użyj kebab-case, tylko małe litery i myślniki. Ta nazwa pojawi się w `node_modules/.package-lock.json` i pnpm workspace.

---

## Krok 2 — `.env.local` (skopiuj z `.env.example`)

```bash
cp .env.example .env.local
```

Następnie wypełnij każdą zmienną:

### `DATABASE_URL`
Connection string do Supabase PostgreSQL.

**Jak uzyskać (krok po kroku):**
1. Wejdź na [supabase.com](https://supabase.com) i utwórz darmowe konto
2. Kliknij **New project** → wybierz nazwę i region (najlepiej `eu-central-1`)
3. Zapamiętaj hasło do bazy (lub wygeneruj nowe) — będzie potrzebne za chwilę
4. Poczekaj ~2 minuty na inicjalizację projektu
5. Przejdź do **Settings → Database → Connection string**
6. Wybierz tryb połączenia:
   - **Transaction** — dla Vercel/serverless (wiele krótkich połączeń)
   - **Session** — dla lokalnego dev lub VPS (jedno długie połączenie)
7. Skopiuj URI i wklej hasło w miejsce `[YOUR-PASSWORD]`

```
# Tryb Transaction (Vercel/serverless):
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres"

# Tryb Session (lokalny dev / VPS):
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

> Dla lokalnego dev możesz używać trybu Session. Na Vercel użyj Transaction.

### `BETTER_AUTH_SECRET`
Losowy 32-bajtowy klucz. Wygeneruj komendą:
```bash
openssl rand -base64 32
```
Przykład: `BETTER_AUTH_SECRET="abc123xyz..."`

> **Nigdy** nie używaj tego samego klucza w dev i produkcji.

### `BETTER_AUTH_URL`
- Development: `http://localhost:3000`
- Produkcja: `https://twoja-domena.com`

### OAuth (opcjonalne — usuń jeśli nie używasz)

**GitHub OAuth:**
1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
2. Homepage URL: `http://localhost:3000`
3. Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Skopiuj Client ID i wygeneruj Client Secret

**Google OAuth:**
1. [console.cloud.google.com](https://console.cloud.google.com) → APIs & Services → Credentials → Create Credentials → OAuth Client ID
2. Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
3. Skopiuj Client ID i Client Secret

### `NEXT_PUBLIC_APP_URL`
- Development: `http://localhost:3000`
- Produkcja: `https://twoja-domena.com`

### `NEXT_PUBLIC_APP_NAME`
Nazwa wyświetlana w tytule przeglądarki:
```
NEXT_PUBLIC_APP_NAME="CRM Dashboard"
```

---

## Krok 3 — `CLAUDE.md`

Wypełnij sekcję **Project Overview** na początku pliku:

```markdown
## Project Overview

**App name**: CRM Dashboard
**Description**: Aplikacja do zarządzania relacjami z klientami dla małych firm.
           Umożliwia śledzenie kontaktów, okazji sprzedażowych i zadań.
**Target users**: Właściciele małych firm i ich zespoły sprzedażowe (5-50 osób)
```

> Bądź konkretny. Im lepiej Claude rozumie cel aplikacji, tym lepsze decyzje podejmuje przy implementacji. Np. zamiast "web app" napisz "SaaS dashboard z subskrypcjami miesięcznymi".

Opcjonalnie dodaj też na dole sekcję ze specyficznymi regułami dla Twojego projektu:

```markdown
## Project-specific Rules

- Wszystkie teksty interfejsu po polsku
- Waluta zawsze w PLN z formatowaniem `1 234,56 zł`
- Daty w formacie DD.MM.YYYY
- Limity: max 1000 kontaktów na plan darmowy
```

---

## Krok 4 — `CLAUDE.local.md`

Ten plik jest w `.gitignore` — pisz tu rzeczy tylko dla siebie (nie trafia do repo).

```markdown
## Local Setup Notes

- Postgres działa lokalnie na porcie 5432, baza: crm_dev
- `pnpm db:push` zamiast migracji w trakcie developmentu
- Konto testowe: test@test.com / password123

## Active Work

- Aktualnie buduję: moduł kontaktów (CRUD + filtrowanie)
- Następny krok: import CSV z kontaktami

## Personal Preferences

- Wolę funkcje zamiast klas
- Komentarze po polsku
```

---

## Krok 5 — `src/lib/auth.ts`

Usuń dostawców OAuth, których nie używasz, żeby nie było błędów przy braku kluczy:

```ts
// Jeśli używasz tylko email/password — usuń socialProviders całkowicie:
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg" }),
  emailAndPassword: { enabled: true },
  // socialProviders: { ... }  ← usuń to
});

// Jeśli używasz tylko GitHub:
socialProviders: {
  github: {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
  },
  // google: { ... }  ← usuń jeśli nie używasz
},
```

---

## Krok 6 — Generowanie tabel Better Auth

Better Auth wymaga swoich tabel w bazie. Wygeneruj je:

```bash
npx better-auth generate
```

To stworzy migrację. Następnie uruchom:

```bash
pnpm db:migrate
# lub w dev:
pnpm db:push
```

---

## Krok 7 — `src/lib/db/schema/index.ts`

Dodaj tutaj schematy tabel specyficzne dla Twojej aplikacji.

Przykład dla tabeli `posts`:

```ts
// src/lib/db/schema/posts.ts
import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  published: boolean("published").default(false).notNull(),
  authorId: text("author_id").notNull(),  // FK do Better Auth users
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
```

Następnie eksportuj z `index.ts`:

```ts
// src/lib/db/schema/index.ts
export * from "./posts";
// export * from "./inne-tabele";
```

---

## Krok 8 — `src/app/layout.tsx`

Zaktualizuj opis w metadata:

```ts
export const metadata: Metadata = {
  title: { ... },
  description: "Opis Twojej aplikacji — pojawi się w SEO i podglądzie linku",
  //            ↑ zmień to na opis swojej aplikacji
};
```

---

## Krok 9 — GitHub Actions secrets

Jeśli używasz GitHub Actions CI, dodaj secrets w repozytorium:
GitHub → Settings → Secrets and variables → Actions → New repository secret

| Secret | Wartość |
|--------|---------|
| `DATABASE_URL` | Connection string do produkcyjnej/CI bazy |
| `BETTER_AUTH_SECRET` | Klucz produkcyjny (inny niż dev!) |
| `BETTER_AUTH_URL` | URL produkcyjny |
| `NEXT_PUBLIC_APP_URL` | URL produkcyjny |

---

## Krok 10 — Pierwsze uruchomienie

```bash
pnpm install
pnpm db:push          # zastosuj schemat (dev)
pnpm dev              # http://localhost:3000
```

Sprawdź że działa:
- [ ] Strona główna ładuje się bez błędów
- [ ] `/login` i `/register` działają
- [ ] `/dashboard` przekierowuje na `/login` gdy nie zalogowany

---

## Szybka lista kontrolna

- [ ] `package.json` — zmieniona nazwa
- [ ] `.env.local` — wypełnione wszystkie wymagane zmienne
- [ ] `CLAUDE.md` — wypełniona sekcja Project Overview
- [ ] `CLAUDE.local.md` — dodane lokalne notatki
- [ ] `src/lib/auth.ts` — usunięci nieużywani dostawcy OAuth
- [ ] Better Auth tables wygenerowane i zaaplikowane
- [ ] `src/lib/db/schema/index.ts` — dodane własne schematy
- [ ] `src/app/layout.tsx` — zaktualizowany opis
- [ ] GitHub secrets skonfigurowane (jeśli CI/CD)
- [ ] `pnpm dev` działa bez błędów
