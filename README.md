# 🥗 NoorishPlan

A no-fuss **weekly weight-loss meal planner** that takes food planning off your plate.
Answer a short questionnaire once, and the app:

1. Calculates a **safe daily & weekly calorie target** based on how much weight you want to
   lose and over what period.
2. Generates a **full 7-day menu** of heart-healthy meals — with easy swap options so you
   pick what you like.
3. Builds a single **weekend shopping list**, combined and grouped by supermarket aisle, so
   you buy everything for the week in one trip.

No accounts, no servers, no build step. Everything runs in your browser and is saved locally
on your device.

## Heart-healthy by design

Every recipe follows an **LDL-cholesterol-conscious, Mediterranean / vegetarian-leaning**
template:

- ❌ No pork, no shellfish/crustaceans
- 🥩 No red meat — protein from fish, legumes, soy, eggs, occasional poultry
- 🧀 Cheese & dairy kept minimal (kefir / yogurt used sparingly)
- 🫒 Built around olive oil, oats, beans, lentils, nuts, seeds and omega-3 fish — the foods
  most associated with lowering LDL

You can further tune it to vegetarian / pescatarian and exclude nuts, gluten, eggs, dairy or
fish.

## How the calorie target is calculated

- **Maintenance (TDEE)** uses the Mifflin-St Jeor equation × your activity level.
- Your target weight + timeframe set a daily deficit, but with **safety guardrails**:
  - Weekly loss is capped at the lower of **1 kg/week** or **1% of body weight**.
  - Daily calories never drop below a floor (1500 kcal men / 1200 kcal women).
  - If your requested timeframe is too aggressive, the app slows the pace and shows a
    realistic finish date instead.

## Running it

It's a static site — just open `index.html` in any modern browser. To serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | App shell: onboarding wizard, weekly plan, shopping list, profile views |
| `styles.css` | All styling (responsive, print-friendly shopping list) |
| `recipes.js` | The curated, heart-healthy recipe library with per-serving nutrition & ingredients |
| `planner.js` | Pure logic: calorie targets, weekly menu generation, shopping-list consolidation |
| `app.js` | UI controller, state, and `localStorage` persistence |

## Disclaimer

NoorishPlan provides general wellness suggestions, **not medical advice**. Talk to your
doctor before starting any weight-loss or cholesterol-management plan.
