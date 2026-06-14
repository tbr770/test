/* =========================================================================
   NoorishPlan — UI controller & state
   ========================================================================= */

const STORE_KEY = 'noorishplan.v1';

const state = {
  profile: null,    // { sex, age, heightCm, weightKg, targetWeight, weeks, activity, ...prefs }
  targets: null,    // output of computeTargets
  plan: null,       // output of buildWeek
};

/* ---- persistence ------------------------------------------------------- */

function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify({
    profile: state.profile,
    targets: state.targets,
    plan: state.plan,
  }));
}

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data.profile || !data.plan) return false;
    state.profile = data.profile;
    state.targets = computeTargets(data.profile);   // recompute so logic stays current
    state.plan = data.plan;
    return true;
  } catch { return false; }
}

/* ---- view switching ---------------------------------------------------- */

const views = ['onboarding', 'plan', 'shopping', 'profile'];
function showView(name) {
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.hidden = v !== name;
  });
  document.getElementById('topNav').hidden = (name === 'onboarding');
  document.querySelectorAll('.nav-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.view === name));
  if (name === 'plan') renderWeek();
  if (name === 'shopping') renderShopping();
  if (name === 'profile') renderProfile();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('topNav').addEventListener('click', e => {
  const btn = e.target.closest('.nav-btn');
  if (btn) showView(btn.dataset.view);
});

/* ===================== ONBOARDING WIZARD ============================== */

const form = document.getElementById('onboardingForm');
const stepEls = [...form.querySelectorAll('.step')];
let stepIndex = 0;

function renderSteps() {
  const wrap = document.getElementById('steps');
  wrap.innerHTML = stepEls.map((_, i) =>
    `<span class="dot ${i === stepIndex ? 'active' : ''} ${i < stepIndex ? 'done' : ''}"></span>`
  ).join('');
}

function showStep(i) {
  stepIndex = i;
  stepEls.forEach((el, idx) => (el.hidden = idx !== i));
  document.getElementById('backBtn').hidden = i === 0;
  document.getElementById('nextBtn').hidden = i >= stepEls.length - 1;
  document.getElementById('buildBtn').hidden = i !== stepEls.length - 1;
  renderSteps();
  if (i === stepEls.length - 1) renderResultSummary();
}

// Unit toggle
form.addEventListener('change', e => {
  if (e.target.name === 'units') {
    const imperial = form.units.value === 'imperial';
    form.querySelector('.metric-fields').hidden = imperial;
    form.querySelector('.imperial-fields').hidden = !imperial;
    document.querySelectorAll('[data-weight-unit]').forEach(s => (s.textContent = imperial ? 'lb' : 'kg'));
  }
});

// Read the form into a normalized (metric) profile object
function readProfile() {
  const f = form;
  const imperial = f.units.value === 'imperial';
  let heightCm, weightKg;
  if (imperial) {
    const ft = num(f.heightFt.value), inch = num(f.heightIn.value);
    heightCm = Math.round((ft * 12 + inch) * 2.54);
    weightKg = round1(num(f.weightLb.value) * 0.453592);
  } else {
    heightCm = num(f.heightCm.value);
    weightKg = num(f.weightKg.value);
  }
  let targetWeight = num(f.targetWeight.value);
  if (imperial) targetWeight = round1(targetWeight * 0.453592);

  return {
    sex: f.sex.value,
    age: num(f.age.value),
    units: f.units.value,
    heightCm, weightKg, targetWeight,
    weeks: num(f.weeks.value),
    activity: Number(f.activity.value),
    vegLevel: f.vegLevel.value,
    mealsPerDay: f.mealsPerDay.value,
    avoid: [...form.querySelectorAll('input[name="avoid"]:checked')].map(c => c.value),
  };
}

function validateStep(i) {
  if (i === 0) {
    const p = readProfile();
    if (!(p.age >= 16) || !(p.heightCm >= 100) || !(p.weightKg >= 30)) {
      alert('Please fill in your age, height and current weight.');
      return false;
    }
  }
  if (i === 1) {
    const p = readProfile();
    if (!(p.targetWeight > 0)) { alert('Enter a target weight.'); return false; }
    if (p.targetWeight >= p.weightKg) {
      alert('Your target weight should be lower than your current weight for a weight-loss plan.');
      return false;
    }
    if (!(p.weeks >= 2)) { alert('Choose at least 2 weeks.'); return false; }
  }
  return true;
}

// Live pace preview on step 2
function renderPacePreview() {
  const p = readProfile();
  const box = document.getElementById('pacePreview');
  if (!(p.targetWeight > 0) || p.targetWeight >= p.weightKg || !(p.weeks >= 2)) {
    box.innerHTML = '<span class="muted">Enter a target to see your projected pace.</span>';
    return;
  }
  const t = computeTargets(p);
  const unit = p.units === 'imperial' ? 'lb' : 'kg';
  const conv = p.units === 'imperial' ? 2.20462 : 1;
  const lossDisp = round1(t.toLose * conv);
  const paceDisp = round1(t.kgPerWeek * conv);
  box.innerHTML = `
    <strong>Target daily calories: ${t.dailyTarget} kcal</strong>
    <ul class="pace-list">
      <li>Lose <b>${lossDisp} ${unit}</b> at a safe <b>${paceDisp} ${unit}/week</b></li>
      <li>Estimated finish: <b>${fmtDate(t.finishDate)}</b> (~${t.weeksNeeded} weeks)</li>
      ${t.paceAdjusted ? `<li class="warn">⚠ We slowed the pace to keep it safe — faster loss isn't recommended.</li>` : ''}
    </ul>`;
}

function renderResultSummary() {
  const p = readProfile();
  const t = computeTargets(p);
  const unit = p.units === 'imperial' ? 'lb' : 'kg';
  const conv = p.units === 'imperial' ? 2.20462 : 1;
  document.getElementById('resultSummary').innerHTML = `
    <div class="result-grid">
      <div class="stat"><span class="big">${t.dailyTarget}</span><span>kcal / day</span></div>
      <div class="stat"><span class="big">${t.weeklyTarget.toLocaleString()}</span><span>kcal / week</span></div>
      <div class="stat"><span class="big">${round1(t.kgPerWeek * conv)}</span><span>${unit} / week</span></div>
    </div>
    <p>You'll go from <b>${round1(p.weightKg * conv)} ${unit}</b> to <b>${round1(p.targetWeight * conv)} ${unit}</b>,
       reaching your goal around <b>${fmtDate(t.finishDate)}</b>.</p>
    <p class="muted">Your maintenance burn is about ${t.tdee} kcal/day; we set a ${t.dailyDeficit} kcal daily deficit.
       Next, we'll generate a full week of heart-healthy meals and a single shopping list.</p>`;
}

document.getElementById('nextBtn').addEventListener('click', () => {
  if (!validateStep(stepIndex)) return;
  showStep(Math.min(stepIndex + 1, stepEls.length - 1));
});
document.getElementById('backBtn').addEventListener('click', () =>
  showStep(Math.max(stepIndex - 1, 0)));

// keep pace preview live
form.addEventListener('input', () => { if (stepIndex === 1) renderPacePreview(); });

document.getElementById('buildBtn').addEventListener('click', () => {
  const p = readProfile();
  state.profile = p;
  state.targets = computeTargets(p);
  state.plan = buildWeek(p, state.targets.dailyTarget);
  save();
  showView('plan');
});

/* ===================== WEEKLY PLAN VIEW =============================== */

function renderWeek() {
  const t = state.targets;
  document.getElementById('planSubtitle').textContent =
    `Target ${t.dailyTarget} kcal/day · ${t.weeklyTarget.toLocaleString()} kcal/week · tap any meal to swap it.`;

  const grid = document.getElementById('weekGrid');
  grid.innerHTML = state.plan.week.map((dayPlan, di) => {
    const tot = dayTotals(dayPlan);
    const pct = Math.min(140, Math.round((tot.kcal / t.dailyTarget) * 100));
    const status = Math.abs(tot.kcal - t.dailyTarget) <= t.dailyTarget * 0.08 ? 'good'
                 : tot.kcal > t.dailyTarget ? 'over' : 'under';
    const meals = dayPlan.slots.map(slot => {
      const m = dayPlan.meals[slot];
      const r = recipeById(m.chosenId);
      if (!r) return '';
      return `
        <button class="meal" data-day="${di}" data-slot="${slot}">
          <span class="meal-slot">${cap(slot)}</span>
          <span class="meal-name">${r.name}</span>
          <span class="meal-meta">${r.kcal} kcal · ${r.protein}g protein <span class="swap-hint">swap ⇄</span></span>
          <span class="ldl">💚 ${r.ldlNote}</span>
        </button>`;
    }).join('');

    return `
      <div class="day-card">
        <div class="day-head">
          <h3>${dayPlan.day}</h3>
          <span class="day-total ${status}">${tot.kcal} kcal</span>
        </div>
        <div class="meter"><div class="meter-fill ${status}" style="width:${pct}%"></div></div>
        <div class="meals">${meals}</div>
        <div class="day-foot">${tot.protein}g protein</div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.meal').forEach(btn =>
    btn.addEventListener('click', () => openSwap(+btn.dataset.day, btn.dataset.slot)));
}

document.getElementById('regenBtn').addEventListener('click', () => {
  state.plan = buildWeek(state.profile, state.targets.dailyTarget);
  // light shuffle: rotate option choice so a reshuffle feels different
  shuffleChoices(state.plan);
  save();
  renderWeek();
});
document.getElementById('toShoppingBtn').addEventListener('click', () => showView('shopping'));

// Pick a varied alternative for each slot so "shuffle" changes the menu
function shuffleChoices(plan) {
  plan.week.forEach(dayPlan => {
    dayPlan.slots.forEach(slot => {
      const m = dayPlan.meals[slot];
      if (!m || m.optionIds.length < 2) return;
      const pick = m.optionIds[Math.floor(Math.random() * Math.min(4, m.optionIds.length))];
      m.chosenId = pick;
    });
  });
}

/* ---- swap modal -------------------------------------------------------- */

const swapModal = document.getElementById('swapModal');
let swapCtx = null;

function openSwap(dayIdx, slot) {
  swapCtx = { dayIdx, slot };
  const m = state.plan.week[dayIdx].meals[slot];
  document.getElementById('swapTitle').textContent =
    `${state.plan.week[dayIdx].day} · ${cap(slot)} — pick one`;
  const box = document.getElementById('swapOptions');
  box.innerHTML = m.optionIds.map(id => {
    const r = recipeById(id);
    const active = id === m.chosenId ? 'active' : '';
    return `
      <button class="swap-opt ${active}" data-id="${id}">
        <span class="meal-name">${r.name}</span>
        <span class="meal-meta">${r.kcal} kcal · ${r.protein}g protein</span>
        <span class="ldl">💚 ${r.ldlNote}</span>
        <span class="ing">${r.ingredients.map(i => i.item).join(' · ')}</span>
      </button>`;
  }).join('');
  box.querySelectorAll('.swap-opt').forEach(btn => btn.addEventListener('click', () => {
    m.chosenId = btn.dataset.id;
    save();
    closeSwap();
    renderWeek();
  }));
  swapModal.hidden = false;
}
function closeSwap() { swapModal.hidden = true; swapCtx = null; }
document.getElementById('swapClose').addEventListener('click', closeSwap);
swapModal.addEventListener('click', e => { if (e.target === swapModal) closeSwap(); });

/* ===================== SHOPPING LIST VIEW ============================ */

function renderShopping() {
  const groups = buildShoppingList(state.plan);
  const el = document.getElementById('shoppingList');
  el.innerHTML = groups.map(g => `
    <div class="aisle">
      <h3>${g.aisle} <span class="count">${g.items.length}</span></h3>
      <ul>
        ${g.items.map((ing, i) => {
          const id = `chk-${g.aisle}-${i}`.replace(/\s+/g, '');
          return `<li>
            <label>
              <input type="checkbox" id="${id}" />
              <span class="qty">${formatQty(ing)}</span>
              <span class="name">${ing.item}</span>
            </label>
          </li>`;
        }).join('')}
      </ul>
    </div>`).join('');
}

document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('copyBtn').addEventListener('click', async () => {
  const groups = buildShoppingList(state.plan);
  const text = groups.map(g =>
    `${g.aisle}\n` + g.items.map(i => `  [ ] ${formatQty(i)} ${i.item}`).join('\n')
  ).join('\n\n');
  try {
    await navigator.clipboard.writeText(`NoorishPlan shopping list\n\n${text}`);
    flash('Copied to clipboard ✓');
  } catch { flash('Copy failed — select and copy manually.'); }
});

/* ===================== PROFILE VIEW ================================== */

function renderProfile() {
  const p = state.profile, t = state.targets;
  const unit = p.units === 'imperial' ? 'lb' : 'kg';
  const conv = p.units === 'imperial' ? 2.20462 : 1;
  const avoid = p.avoid.length ? p.avoid.join(', ') : 'none';
  document.getElementById('profileSummary').innerHTML = `
    <div class="result-grid">
      <div class="stat"><span class="big">${t.dailyTarget}</span><span>kcal / day</span></div>
      <div class="stat"><span class="big">${t.weeklyTarget.toLocaleString()}</span><span>kcal / week</span></div>
      <div class="stat"><span class="big">${round1(t.kgPerWeek * conv)}</span><span>${unit} / week</span></div>
    </div>
    <table class="profile-table">
      <tr><td>Current → target</td><td>${round1(p.weightKg * conv)} → ${round1(p.targetWeight * conv)} ${unit}</td></tr>
      <tr><td>To lose</td><td>${round1(t.toLose * conv)} ${unit}</td></tr>
      <tr><td>Projected finish</td><td>${fmtDate(t.finishDate)} (~${t.weeksNeeded} weeks)</td></tr>
      <tr><td>Maintenance (TDEE)</td><td>${t.tdee} kcal/day</td></tr>
      <tr><td>Daily deficit</td><td>${t.dailyDeficit} kcal</td></tr>
      <tr><td>Diet style</td><td>${cap(p.vegLevel)} · heart-healthy / LDL-conscious</td></tr>
      <tr><td>Meals per day</td><td>${p.mealsPerDay === '4' ? '3 meals + snack' : '3 meals'}</td></tr>
      <tr><td>Avoiding</td><td>${avoid}</td></tr>
    </table>`;
}

document.getElementById('editGoalBtn').addEventListener('click', () => {
  prefillForm(state.profile);
  showView('onboarding');
  showStep(0);
});
document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('Reset your goal, plan and shopping list? This cannot be undone.')) {
    localStorage.removeItem(STORE_KEY);
    state.profile = state.targets = state.plan = null;
    form.reset();
    showView('onboarding');
    showStep(0);
  }
});

function prefillForm(p) {
  const f = form;
  f.sex.value = p.sex; f.age.value = p.age;
  f.units.value = p.units;
  const imperial = p.units === 'imperial';
  f.querySelector('.metric-fields').hidden = imperial;
  f.querySelector('.imperial-fields').hidden = !imperial;
  document.querySelectorAll('[data-weight-unit]').forEach(s => (s.textContent = imperial ? 'lb' : 'kg'));
  if (imperial) {
    const totalIn = Math.round(p.heightCm / 2.54);
    f.heightFt.value = Math.floor(totalIn / 12);
    f.heightIn.value = totalIn % 12;
    f.weightLb.value = round1(p.weightKg * 2.20462);
    f.targetWeight.value = round1(p.targetWeight * 2.20462);
  } else {
    f.heightCm.value = p.heightCm;
    f.weightKg.value = p.weightKg;
    f.targetWeight.value = p.targetWeight;
  }
  f.weeks.value = p.weeks;
  f.activity.value = p.activity;
  f.vegLevel.value = p.vegLevel;
  f.mealsPerDay.value = p.mealsPerDay;
  form.querySelectorAll('input[name="avoid"]').forEach(c => (c.checked = p.avoid.includes(c.value)));
}

/* ---- small helpers ----------------------------------------------------- */

function num(v) { const n = parseFloat(v); return isNaN(n) ? 0 : n; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function fmtDate(d) { return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); }

let flashTimer;
function flash(msg) {
  let el = document.getElementById('flash');
  if (!el) {
    el = document.createElement('div');
    el.id = 'flash'; el.className = 'flash';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

/* ---- boot -------------------------------------------------------------- */

(function init() {
  renderSteps();
  showStep(0);
  if (load()) {
    showView('plan');
  } else {
    showView('onboarding');
  }
})();
