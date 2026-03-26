# /design-system

Zaimplementuj design system z Google Stitch do projektu.

## Jak używać

Podaj jeden lub więcej z poniższych źródeł:
- Zrzut ekranu z Stitch (wklej obraz)
- Kod CSS/JSON z tokenami ze Stitch (wklej kod)
- Oba naraz (najlepszy rezultat)

## Co zostanie zaktualizowane

### 1. `src/app/globals.css`
Tokeny design systemu jako CSS variables:
- Kolory (primary, secondary, background, foreground, muted, accent, destructive itd.)
- Border radius
- Typografia (font family, font size scale)
- Spacing (jeśli Stitch definiuje własny)
- Cienie (box-shadow)

### 2. `src/app/layout.tsx`
Załadowanie fontów zdefiniowanych w Stitch przez `next/font`.

### 3. Opcjonalnie — rozszerzenie Tailwind
Jeśli Stitch definiuje dodatkowe tokeny spoza standardowej palety shadcn/ui,
zostaną dodane do konfiguracji Tailwind przez `@theme` w CSS.

## Zasady implementacji

- Zawsze mapuj tokeny Stitch na istniejące zmienne CSS shadcn/ui
  (np. kolor primary ze Stitch → `--primary`)
- Własne tokeny Stitch bez odpowiednika w shadcn/ui dodaj jako
  `--stitch-[nazwa]` w sekcji "Stitch custom tokens"
- Nie zmieniaj nazw zmiennych shadcn/ui — zmieniaj tylko ich wartości
- Konwertuj kolory HEX/RGB ze Stitch na format HSL (wymagany przez shadcn/ui)
- Zachowaj dark mode jeśli Stitch go definiuje
- Używaj `next/font` dla fontów Google (nie CDN link)

## Format konwersji kolorów

Stitch eksportuje kolory jako HEX lub RGB. shadcn/ui wymaga HSL bez nawiasów:
```
#3B82F6  →  hsl(217, 91%, 60%)  →  217 91% 60%
```

$ARGUMENTS
