/* =========================================================================
   NoorishPlan — planning engine (no UI here, pure logic)
   ========================================================================= */

const KCAL_PER_KG = 7700;        // approx energy in 1 kg of body fat
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/* ---- Calorie target ---------------------------------------------------- */

// Mifflin-St Jeor Basal Metabolic Rate
function bmr({ sex, age, heightCm, weightKg }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === 'male' ? base + 5 : base - 161;
}

/**
 * Compute a SAFE daily calorie target.
 * Guardrails:
 *   • Weekly loss capped at min(1 kg, 1% of body weight).
 *   • Daily calories never below a floor (1500 male / 1200 female).
 *   • If the requested timeframe is too aggressive, we slow the pace and
 *     report the realistic finish date instead.
 */
function computeTargets(p) {
  const tdee = Math.round(bmr(p) * p.activity);
  const toLose = Math.max(0, p.weightKg - p.targetWeight);     // kg
  const floor = p.sex === 'male' ? 1500 : 1200;

  // Pace the user asked for
  const requestedKgPerWeek = p.weeks > 0 ? toLose / p.weeks : 0;
  const safeKgPerWeek = Math.min(1, p.weightKg * 0.01);        // safety cap
  const kgPerWeek = Math.min(requestedKgPerWeek, safeKgPerWeek);

  // Daily deficit from the (possibly slowed) pace
  let dailyDeficit = (kgPerWeek * KCAL_PER_KG) / 7;
  let dailyTarget = Math.round(tdee - dailyDeficit);

  // Respect the calorie floor; recompute the achievable deficit/pace
  let flooredByMin = false;
  if (dailyTarget < floor) {
    dailyTarget = floor;
    dailyDeficit = tdee - floor;
    flooredByMin = true;
  }

  const effKgPerWeek = (dailyDeficit * 7) / KCAL_PER_KG;
  const weeksNeeded = effKgPerWeek > 0 ? Math.ceil(toLose / effKgPerWeek) : 0;
  const paceAdjusted = kgPerWeek < requestedKgPerWeek - 0.001 || flooredByMin;

  const finish = new Date();
  finish.setDate(finish.getDate() + weeksNeeded * 7);

  return {
    tdee,
    dailyTarget,
    weeklyTarget: dailyTarget * 7,
    dailyDeficit: Math.round(dailyDeficit),
    kgPerWeek: round1(effKgPerWeek),
    requestedKgPerWeek: round1(requestedKgPerWeek),
    toLose: round1(toLose),
    weeksNeeded,
    finishDate: finish,
    paceAdjusted,
    floor,
  };
}

/* ---- Recipe filtering -------------------------------------------------- */

function allowedRecipes(prefs) {
  const avoid = new Set(prefs.avoid || []);
  return RECIPES.filter(r => {
    // Vegetarian level
    if (prefs.vegLevel === 'vegetarian' && r.type !== 'veg') return false;
    if (prefs.vegLevel === 'pescatarian' && r.type === 'poultry') return false;
    // Explicit avoidances
    if (r.contains.some(c => avoid.has(c))) return false;
    return true;
  });
}

/* ---- Meal-slot calorie split ------------------------------------------ */

function slotTargets(dailyTarget, withSnack) {
  return withSnack
    ? { breakfast: dailyTarget * 0.25, lunch: dailyTarget * 0.33, dinner: dailyTarget * 0.34, snack: dailyTarget * 0.08 }
    : { breakfast: dailyTarget * 0.30, lunch: dailyTarget * 0.35, dinner: dailyTarget * 0.35 };
}

// Rank recipes in a category by closeness to the slot's calorie goal.
function optionsForSlot(pool, category, goalKcal) {
  return pool
    .filter(r => r.category === category)
    .map(r => ({ r, diff: Math.abs(r.kcal - goalKcal) }))
    .sort((a, b) => a.diff - b.diff)
    .map(o => o.r);
}

/**
 * Build a 7-day plan. Each day/slot holds the chosen recipe plus a list of
 * ranked alternatives the user can swap to. We avoid repeating the same
 * recipe on consecutive picks where the pool is large enough.
 */
function buildWeek(prefs, dailyTarget) {
  const pool = allowedRecipes(prefs);
  const withSnack = Number(prefs.mealsPerDay) === 4;
  const slots = withSnack ? ['breakfast', 'lunch', 'dinner', 'snack'] : ['breakfast', 'lunch', 'dinner'];
  const goals = slotTargets(dailyTarget, withSnack);

  const used = {};                          // slot -> [ids] already chosen this week
  slots.forEach(s => (used[s] = []));

  const week = DAYS.map(day => {
    const meals = {};
    slots.forEach(slot => {
      const ranked = optionsForSlot(pool, slot, goals[slot]);
      // Spread variety across the week: prefer a good-fitting recipe we
      // haven't used yet; only repeat once every option has appeared.
      const unused = ranked.filter(r => !used[slot].includes(r.id));
      const candidates = unused.length ? unused : ranked;
      // among the unused, still bias toward the closest calorie fit
      const chosen = candidates[0] || ranked[0];
      if (chosen) {
        used[slot].push(chosen.id);
        meals[slot] = {
          chosenId: chosen.id,
          // keep the best-fitting alternatives for the swap menu
          optionIds: ranked.slice(0, 6).map(r => r.id),
        };
      }
    });
    return { day, slots, meals };
  });

  return { week, slots, withSnack };
}

/* ---- Daily totals ------------------------------------------------------ */

function dayTotals(dayPlan) {
  let kcal = 0, protein = 0;
  dayPlan.slots.forEach(slot => {
    const m = dayPlan.meals[slot];
    if (!m) return;
    const r = recipeById(m.chosenId);
    if (r) { kcal += r.kcal; protein += r.protein; }
  });
  return { kcal, protein };
}

function recipeById(id) { return RECIPES.find(r => r.id === id); }

/* ---- Shopping list ----------------------------------------------------- */

/**
 * Combine every ingredient across the chosen meals for all 7 days.
 * Items are merged by (name + unit); quantities summed; grouped by aisle.
 */
function buildShoppingList(plan) {
  const merged = {};   // key -> { item, qty, unit, aisle }
  plan.week.forEach(dayPlan => {
    dayPlan.slots.forEach(slot => {
      const m = dayPlan.meals[slot];
      if (!m) return;
      const r = recipeById(m.chosenId);
      if (!r) return;
      r.ingredients.forEach(ing => {
        const key = `${ing.item.toLowerCase()}|${ing.unit}`;
        if (!merged[key]) merged[key] = { ...ing };
        else merged[key].qty += ing.qty;
      });
    });
  });

  // Group by aisle, tidy quantities
  const byAisle = {};
  Object.values(merged).forEach(ing => {
    ing.qty = round1(ing.qty);
    (byAisle[ing.aisle] ||= []).push(ing);
  });
  Object.values(byAisle).forEach(list => list.sort((a, b) => a.item.localeCompare(b.item)));

  // Stable, shopping-friendly aisle order
  const order = [
    'Produce', 'Fish & seafood', 'Poultry', 'Refrigerated', 'Dairy & alternatives',
    'Frozen', 'Canned goods', 'Grains & cereal', 'Bakery', 'Nuts & seeds',
    'Oils & vinegar', 'Pantry', 'Spices',
  ];
  return order
    .filter(a => byAisle[a])
    .map(a => ({ aisle: a, items: byAisle[a] }));
}

/* ---- helpers ----------------------------------------------------------- */

function round1(n) { return Math.round(n * 10) / 10; }

function formatQty(ing) {
  const q = ing.qty % 1 === 0 ? ing.qty : ing.qty.toFixed(1);
  const unit = ing.unit === 'pc' ? '' : ` ${ing.unit}`;
  const plural = ing.unit === 'pc' && ing.qty !== 1 ? '' : '';
  return `${q}${unit}${plural}`;
}

if (typeof module !== 'undefined') {
  module.exports = { computeTargets, buildWeek, buildShoppingList, dayTotals, recipeById, DAYS };
}
