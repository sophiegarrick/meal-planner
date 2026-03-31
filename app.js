// ============================================================
// DEFAULT DATA (loaded on first run, then localStorage takes over)
// ============================================================
const DEFAULT_MEALS = [
  { "id": "sausages-two-salad", "name": "Sausages and Two Salad", "categories": ["easy-cook", "quick-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "steak-mixed-rice-kimchi", "name": "Steak + Mixed Rice with Kimchi and Kkucktuggi", "categories": ["easy-cook"], "chilliLevel": "mild", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "bulgogi-mixed-rice-kimchi", "name": "Bulgogi + Mixed Rice with Kimchi and Kkucktuggi", "categories": ["comfort-food"], "chilliLevel": "mild", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "chili-con-carne", "name": "Chili Con Carne with Corn Chips", "categories": ["big-cook", "comfort-food"], "chilliLevel": "hot", "sophieOnly": false, "servings": 6, "isNew": false, "notes": "" },
  { "id": "thai-green-curry", "name": "Thai Green Curry", "categories": ["comfort-food"], "chilliLevel": "medium", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "potato-leek-soup", "name": "Potato Leek Soup with Fresh Bread", "categories": ["comfort-food", "healthy"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "korean-chilli-soup", "name": "Korean Chilli Soup", "categories": ["comfort-food"], "chilliLevel": "hot", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "korean-seaweed-soup", "name": "Korean Seaweed Soup", "categories": ["healthy"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "korean-oxtail-soup", "name": "Korean Oxtail Soup", "categories": ["big-cook", "comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 6, "isNew": false, "notes": "" },
  { "id": "crumbed-lamb-cutlets", "name": "Crumbed Lamb Cutlets + Broccoli Salad and Mash", "categories": ["comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "schnitzel-mash-broccolini", "name": "Schnitzel + Mash + Broccolini", "categories": ["easy-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "dumplings-asian-greens", "name": "Dumplings + Asian-Style Green Beans + Edamame", "categories": ["easy-cook", "quick-cook"], "chilliLevel": "mild", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "spaghetti-bolognese", "name": "Spaghetti Bolognese w/ Green Salad + Garlic Bread", "categories": ["big-cook", "comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 6, "isNew": false, "notes": "" },
  { "id": "stroganoff", "name": "Stroganoff", "categories": ["comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "chicken-pesto-pasta", "name": "Chicken Pesto Pasta with Pear and Pine Nut Salad", "categories": ["comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "butter-chicken", "name": "Butter Chicken with Rice and Naan", "categories": ["comfort-food"], "chilliLevel": "mild", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "swedish-meatballs", "name": "Swedish Meatballs, Mash, Red Cabbage", "categories": ["comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "lasagne", "name": "Lasagne with Greek Salad", "categories": ["big-cook", "comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 8, "isNew": false, "notes": "" },
  { "id": "honey-soy-chicken-wings", "name": "Honey Soy Chicken Wings with Rice", "categories": ["easy-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "lamb-shoulder-roast", "name": "Lamb Shoulder Roast w/ Roast Veggies", "categories": ["big-cook", "comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 6, "isNew": false, "notes": "" },
  { "id": "pork-belly-coleslaw", "name": "Pork Belly + Coleslaw", "categories": ["big-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "alfredo-pasta", "name": "Alfredo Pasta", "categories": ["easy-cook", "quick-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "fast-japanese-pork-curry", "name": "Fast Japanese Pork Curry", "categories": ["quick-cook"], "chilliLevel": "mild", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "black-bean-noodles", "name": "Black Bean Sauce with Noodles", "categories": ["quick-cook"], "chilliLevel": "mild", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "japchae", "name": "Japchae", "categories": ["comfort-food"], "chilliLevel": "mild", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "burrito-taco-slow-cook", "name": "Burrito/Taco w/ Slow-Cooked Beef or Pork", "categories": ["big-cook", "comfort-food"], "chilliLevel": "medium", "sophieOnly": false, "servings": 6, "isNew": false, "notes": "" },
  { "id": "udon", "name": "Udon", "categories": ["quick-cook", "comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "homemade-pizza", "name": "Homemade Pizza", "categories": ["comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "lamb-laab", "name": "Lamb Laab", "categories": ["healthy", "comfort-food"], "chilliLevel": "hot", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "lamb-koftas", "name": "Lamb Koftas + Pearl Cous Cous Salad + Hummus, Babaganoush, Toum and Flatbread", "categories": ["comfort-food"], "chilliLevel": "none", "sophieOnly": false, "servings": 4, "isNew": false, "notes": "" },
  { "id": "oyakodon", "name": "Oyakodon", "categories": ["easy-cook", "quick-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "garlic-butter-scallops", "name": "Garlic Butter Scallops", "categories": ["easy-cook", "sophie-only"], "chilliLevel": "none", "sophieOnly": true, "servings": 1, "isNew": false, "notes": "Sophie only — Stef doesn't eat seafood" },
  { "id": "dijon-salmon", "name": "Dijon Salmon", "categories": ["easy-cook", "healthy", "sophie-only"], "chilliLevel": "none", "sophieOnly": true, "servings": 1, "isNew": false, "notes": "Sophie only — Stef doesn't eat seafood" },
  { "id": "momofuku-pork-shoulder", "name": "Momofuku Style Pork Shoulder", "categories": ["big-cook", "comfort-food"], "chilliLevel": "medium", "sophieOnly": false, "servings": 8, "isNew": false, "notes": "" },
  { "id": "sous-vide-steak", "name": "Sous Vide and Cast Iron Finished Steak", "categories": ["big-cook"], "chilliLevel": "none", "sophieOnly": false, "servings": 2, "isNew": false, "notes": "" },
  { "id": "gamjatang-pork-jowl-soup", "name": "Gamjatang-Inspired Pork Jowl Soup", "categories": ["big-cook", "comfort-food"], "chilliLevel": "hot", "sophieOnly": false, "servings": 6, "isNew": false, "notes": "" }
];

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MEAL_TYPES = ['lunch', 'dinner'];
const CATEGORIES = ['easy-cook', 'big-cook', 'comfort-food', 'healthy', 'quick-cook', 'sophie-only'];
const CAT_LABELS = { 'easy-cook': 'Easy Cook', 'big-cook': 'Big Cook', 'comfort-food': 'Comfort Food', 'healthy': 'Healthy', 'quick-cook': 'Quick Cook', 'sophie-only': 'Sophie Only' };
const CHILLI_LEVELS = ['none', 'mild', 'medium', 'hot'];
const HOUSEHOLD_SIZE = 2;

// ============================================================
// STATE
// ============================================================
let meals = [];
let weeklyPlans = [];
let currentWeekStart = getMonday(new Date());
let activeView = 'library';
let activeFilters = [];
let searchQuery = '';
let pickerTarget = null; // { weekStart, day, mealType }

// ============================================================
// INIT
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupNav();
  renderLibrary();
  renderPlanner();
  setupEventListeners();
});

function loadData() {
  const savedMeals = localStorage.getItem('mealplanner_meals');
  const savedPlans = localStorage.getItem('mealplanner_plans');
  meals = savedMeals ? JSON.parse(savedMeals) : JSON.parse(JSON.stringify(DEFAULT_MEALS));
  weeklyPlans = savedPlans ? JSON.parse(savedPlans) : [];
}

function saveData() {
  localStorage.setItem('mealplanner_meals', JSON.stringify(meals));
  localStorage.setItem('mealplanner_plans', JSON.stringify(weeklyPlans));
}

// ============================================================
// NAV
// ============================================================
function setupNav() {
  document.querySelectorAll('nav button').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.dataset.view);
    });
  });
}

function switchView(view) {
  activeView = view;
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
}

// ============================================================
// LIBRARY VIEW
// ============================================================
function renderLibrary() {
  const grid = document.getElementById('meal-grid');
  const filtered = getFilteredMeals();

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="no-results">No meals match your filters.</div>';
    return;
  }

  grid.innerHTML = filtered.map(meal => mealCardHTML(meal)).join('');
  grid.querySelectorAll('.meal-card').forEach(card => {
    card.addEventListener('click', () => openMealModal(card.dataset.id));
  });
}

function getFilteredMeals() {
  return meals.filter(m => {
    const matchesSearch = !searchQuery || m.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCats = activeFilters.length === 0 || activeFilters.every(f => m.categories.includes(f));
    return matchesSearch && matchesCats;
  });
}

function mealCardHTML(meal) {
  const extraMeals = Math.floor((meal.servings - HOUSEHOLD_SIZE) / HOUSEHOLD_SIZE);
  return `
    <div class="meal-card" data-id="${meal.id}">
      <div class="meal-card-name">${escHtml(meal.name)}</div>
      <div class="meal-card-badges">
        ${meal.categories.map(c => `<span class="badge badge-${c}">${CAT_LABELS[c] || c}</span>`).join('')}
        ${meal.isNew ? '<span class="badge badge-new">New</span>' : ''}
      </div>
      <div class="meal-card-meta">
        ${chilliHTML(meal.chilliLevel)}
        <span class="servings-tag">${servsLabel(meal.servings, extraMeals)}</span>
      </div>
    </div>`;
}

function servsLabel(servings, extra) {
  if (servings <= HOUSEHOLD_SIZE) return 'One meal';
  return `+${extra} leftover${extra > 1 ? 's' : ''}`;
}

// ============================================================
// CHILLI INDICATOR
// ============================================================
function chilliHTML(level) {
  if (level === 'none') return '<div class="chilli-indicator"></div>';
  const counts = { mild: 1, medium: 2, hot: 3 };
  const filled = counts[level] || 0;
  const dots = Array.from({ length: 3 }, (_, i) =>
    `<div class="chilli-dot ${i < filled ? `filled-${level}` : 'empty'}"></div>`
  ).join('');
  return `<div class="chilli-indicator" title="Chilli: ${level}">${dots}</div>`;
}

// ============================================================
// PLANNER VIEW
// ============================================================
function renderPlanner() {
  renderWeekLabel();
  renderWeekTable();
  renderStats();
}

function renderWeekLabel() {
  const end = new Date(currentWeekStart);
  end.setDate(end.getDate() + 6);
  document.getElementById('week-label').textContent =
    `${formatDate(currentWeekStart)} – ${formatDate(end)}`;
}

function renderWeekTable() {
  const plan = getOrCreateWeekPlan(currentWeekStart);
  const todayStr = dateKey(new Date());
  const weekStartStr = dateKey(currentWeekStart);

  const thead = document.getElementById('week-thead');
  const tbody = document.getElementById('week-tbody');

  // Header row
  thead.innerHTML = '<th></th>' + DAYS.map((day, i) => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + i);
    const isToday = dateKey(d) === todayStr;
    return `<th class="${isToday ? 'today-col' : ''}">${DAY_LABELS[i]}<br><span style="font-weight:400;color:var(--text-muted)">${formatDateShort(d)}</span></th>`;
  }).join('');

  // Body rows
  tbody.innerHTML = MEAL_TYPES.map(type => {
    const cells = DAYS.map((day, i) => {
      const d = new Date(currentWeekStart);
      d.setDate(d.getDate() + i);
      const isToday = dateKey(d) === todayStr;
      const slotKey = `${day}-${type}`;
      const mealId = plan.slots[slotKey] || null;
      const meal = mealId ? meals.find(m => m.id === mealId) : null;
      return `<td class="plan-cell${isToday ? ' today-col' : ''}" data-day="${day}" data-type="${type}" data-week="${weekStartStr}">
        ${meal ? assignedCellHTML(meal, day, type, weekStartStr) : emptyCellHTML()}
      </td>`;
    }).join('');
    return `<tr><td class="meal-type-label">${type === 'lunch' ? 'Lunch' : 'Dinner'}</td>${cells}</tr>`;
  }).join('');

  // Attach events
  tbody.querySelectorAll('.plan-cell').forEach(cell => {
    cell.addEventListener('click', e => {
      if (e.target.classList.contains('cell-remove')) return;
      openPickerModal(cell.dataset.week, cell.dataset.day, cell.dataset.type);
    });
  });
  tbody.querySelectorAll('.cell-remove').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      clearSlot(btn.dataset.week, btn.dataset.day, btn.dataset.type);
    });
  });
}

function assignedCellHTML(meal, day, type, weekStr) {
  const extra = Math.floor((meal.servings - HOUSEHOLD_SIZE) / HOUSEHOLD_SIZE);
  return `<div class="plan-cell-content">
    <div class="plan-cell-meal">
      <button class="cell-remove" data-day="${day}" data-type="${type}" data-week="${weekStr}" title="Remove">&times;</button>
      <div class="plan-cell-meal-name">${escHtml(meal.name)}</div>
      <div class="plan-cell-meal-meta">
        ${chilliHTML(meal.chilliLevel)}
        ${extra > 0 ? `<span class="leftover-tag">+${extra} left</span>` : ''}
        ${meal.sophieOnly ? '<span class="badge badge-sophie-only" style="font-size:10px">S only</span>' : ''}
      </div>
    </div>
  </div>`;
}

function emptyCellHTML() {
  return `<div class="plan-cell-content"><div class="plan-cell-empty">+</div></div>`;
}

// ============================================================
// STATS
// ============================================================
function renderStats() {
  const plan = getOrCreateWeekPlan(currentWeekStart);
  const slots = Object.values(plan.slots).filter(Boolean);
  const assigned = slots.map(id => meals.find(m => m.id === id)).filter(Boolean);

  const dinners = DAYS.filter(d => plan.slots[`${d}-dinner`]).length;
  const lunches = DAYS.filter(d => plan.slots[`${d}-lunch`]).length;

  const uniqueDinnerIds = [...new Set(DAYS.map(d => plan.slots[`${d}-dinner`]).filter(Boolean))];
  const newMeals = uniqueDinnerIds.filter(id => {
    const m = meals.find(m => m.id === id);
    return m && m.isNew;
  }).length;

  const seafoodMeals = assigned.filter(m => m.sophieOnly).length;

  // Leftovers balance
  const totalServingsFromDinners = uniqueDinnerIds.reduce((sum, id) => {
    const m = meals.find(m => m.id === id);
    return sum + (m ? m.servings : 0);
  }, 0);
  const lunchesFromLeftovers = Math.floor((totalServingsFromDinners - dinners * HOUSEHOLD_SIZE) / HOUSEHOLD_SIZE);

  const panel = document.getElementById('stats-panel');
  panel.innerHTML = `
    <h3>Week at a Glance</h3>
    <div class="stat-row">
      <div class="stat-label">Dinners planned</div>
      <div class="stat-value ${dinners >= 5 ? 'ok' : dinners < 3 ? 'warn' : ''}">${dinners}/7</div>
      <div class="stat-bar-wrap"><div class="stat-bar ${dinners < 3 ? 'warn' : ''}" style="width:${Math.round(dinners/7*100)}%"></div></div>
    </div>
    <div class="stat-row">
      <div class="stat-label">Lunches planned</div>
      <div class="stat-value">${lunches}/7</div>
      <div class="stat-bar-wrap"><div class="stat-bar" style="width:${Math.round(lunches/7*100)}%"></div></div>
    </div>
    <div class="stat-row">
      <div class="stat-label">New meals this week</div>
      <div class="stat-value ${newMeals > 2 ? 'warn' : 'ok'}">${newMeals}</div>
    </div>
    <div class="stat-row">
      <div class="stat-label">Seafood (Sophie)</div>
      <div class="stat-value">${seafoodMeals}</div>
    </div>
    <div class="stat-row">
      <div class="stat-label">Leftover potential</div>
      <div class="stat-value ok">~${Math.max(0, lunchesFromLeftovers)} meals</div>
    </div>
    ${buildAlerts(newMeals, seafoodMeals, dinners, lunchesFromLeftovers)}
  `;
}

function buildAlerts(newMeals, seafood, dinners, leftovers) {
  const alerts = [];
  if (newMeals > 2) alerts.push(`<div class="alert-box">Too many new meals (${newMeals}). Try to keep it to 1–2 per week.</div>`);
  if (seafood === 0) alerts.push(`<div class="alert-box info">No seafood planned. Consider adding one for Sophie this week.</div>`);
  if (dinners < 3) alerts.push(`<div class="alert-box">Fewer than 3 dinners planned — you may need more shopping.</div>`);
  if (dinners === 7) alerts.push(`<div class="alert-box good">Full week of dinners planned!</div>`);
  if (leftovers >= 3) alerts.push(`<div class="alert-box good">Plenty of leftovers — lunches mostly covered.</div>`);
  return alerts.join('');
}

// ============================================================
// WEEK PLAN HELPERS
// ============================================================
function getOrCreateWeekPlan(date) {
  const key = dateKey(date);
  let plan = weeklyPlans.find(p => p.weekStart === key);
  if (!plan) {
    plan = { weekStart: key, slots: {} };
    DAYS.forEach(d => MEAL_TYPES.forEach(t => { plan.slots[`${d}-${t}`] = null; }));
    weeklyPlans.push(plan);
  }
  return plan;
}

function clearSlot(weekStr, day, mealType) {
  const plan = weeklyPlans.find(p => p.weekStart === weekStr);
  if (plan) {
    plan.slots[`${day}-${mealType}`] = null;
    saveData();
    renderPlanner();
  }
}

function assignMeal(weekStr, day, mealType, mealId) {
  let plan = weeklyPlans.find(p => p.weekStart === weekStr);
  if (!plan) {
    plan = getOrCreateWeekPlan(new Date(weekStr));
  }
  plan.slots[`${day}-${mealType}`] = mealId;
  saveData();
  renderPlanner();
}

// ============================================================
// MEAL PICKER MODAL
// ============================================================
function openPickerModal(weekStr, day, mealType) {
  pickerTarget = { weekStr, day, mealType };
  const dayLabel = DAY_LABELS[DAYS.indexOf(day)];
  document.getElementById('picker-title').textContent = `Pick ${mealType} — ${dayLabel}`;
  document.getElementById('picker-search').value = '';
  document.getElementById('picker-cat-filters').innerHTML =
    CATEGORIES.map(c => `<span class="chip" data-cat="${c}">${CAT_LABELS[c]}</span>`).join('');

  document.querySelectorAll('#picker-cat-filters .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      renderPickerList();
    });
  });

  renderPickerList();
  document.getElementById('picker-modal').classList.add('open');
}

function renderPickerList() {
  const query = document.getElementById('picker-search').value.toLowerCase();
  const activeCats = [...document.querySelectorAll('#picker-cat-filters .chip.active')].map(c => c.dataset.cat);

  const filtered = meals.filter(m => {
    const matchSearch = !query || m.name.toLowerCase().includes(query);
    const matchCats = activeCats.length === 0 || activeCats.every(c => m.categories.includes(c));
    return matchSearch && matchCats;
  });

  const list = document.getElementById('picker-list');
  if (filtered.length === 0) {
    list.innerHTML = '<div class="picker-no-results">No meals match.</div>';
    return;
  }

  list.innerHTML = filtered.map(meal => {
    const extra = Math.floor((meal.servings - HOUSEHOLD_SIZE) / HOUSEHOLD_SIZE);
    return `<div class="picker-item" data-id="${meal.id}">
      <div class="picker-item-name">${escHtml(meal.name)}</div>
      <div class="picker-item-meta">
        ${chilliHTML(meal.chilliLevel)}
        ${extra > 0 ? `<span class="leftover-tag">+${extra} left</span>` : ''}
        ${meal.sophieOnly ? '<span class="badge badge-sophie-only" style="font-size:10px">S</span>' : ''}
        ${meal.isNew ? '<span class="badge badge-new" style="font-size:10px">New</span>' : ''}
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.picker-item').forEach(item => {
    item.addEventListener('click', () => {
      if (pickerTarget) {
        assignMeal(pickerTarget.weekStr, pickerTarget.day, pickerTarget.mealType, item.dataset.id);
      }
      closePickerModal();
    });
  });
}

function closePickerModal() {
  document.getElementById('picker-modal').classList.remove('open');
  pickerTarget = null;
}

// ============================================================
// MEAL EDIT/ADD MODAL
// ============================================================
function openMealModal(mealId) {
  const meal = mealId ? meals.find(m => m.id === mealId) : null;
  const modal = document.getElementById('meal-modal');
  document.getElementById('meal-modal-title').textContent = meal ? 'Edit Meal' : 'Add Meal';
  document.getElementById('meal-id').value = meal ? meal.id : '';
  document.getElementById('meal-name').value = meal ? meal.name : '';
  document.getElementById('meal-servings').value = meal ? meal.servings : 2;
  document.getElementById('meal-chilli').value = meal ? meal.chilliLevel : 'none';
  document.getElementById('meal-isnew').checked = meal ? meal.isNew : false;
  document.getElementById('meal-notes').value = meal ? meal.notes : '';

  CATEGORIES.forEach(c => {
    const cb = document.getElementById(`cat-${c}`);
    if (cb) cb.checked = meal ? meal.categories.includes(c) : false;
  });

  document.getElementById('meal-delete-btn').style.display = meal ? 'inline-flex' : 'none';
  modal.classList.add('open');
}

function saveMealFromModal() {
  const id = document.getElementById('meal-id').value;
  const name = document.getElementById('meal-name').value.trim();
  if (!name) { alert('Meal name is required.'); return; }

  const categories = CATEGORIES.filter(c => document.getElementById(`cat-${c}`)?.checked);
  const sophieOnly = categories.includes('sophie-only');

  const mealData = {
    id: id || slugify(name),
    name,
    categories,
    chilliLevel: document.getElementById('meal-chilli').value,
    sophieOnly,
    servings: parseInt(document.getElementById('meal-servings').value) || 2,
    isNew: document.getElementById('meal-isnew').checked,
    notes: document.getElementById('meal-notes').value.trim()
  };

  if (id) {
    const idx = meals.findIndex(m => m.id === id);
    if (idx !== -1) meals[idx] = mealData;
  } else {
    // ensure unique id
    if (meals.find(m => m.id === mealData.id)) mealData.id = mealData.id + '-' + Date.now();
    meals.push(mealData);
  }

  saveData();
  closeMealModal();
  renderLibrary();
}

function deleteMealFromModal() {
  const id = document.getElementById('meal-id').value;
  if (!id || !confirm('Delete this meal?')) return;
  meals = meals.filter(m => m.id !== id);
  // Remove from all plans
  weeklyPlans.forEach(p => {
    Object.keys(p.slots).forEach(k => {
      if (p.slots[k] === id) p.slots[k] = null;
    });
  });
  saveData();
  closeMealModal();
  renderLibrary();
  renderPlanner();
}

function closeMealModal() {
  document.getElementById('meal-modal').classList.remove('open');
}

// ============================================================
// IMPORT / EXPORT
// ============================================================
function exportData() {
  const data = { meals, weeklyPlans };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `meal-planner-backup-${dateKey(new Date())}.json`;
  a.click();
}

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = evt => {
    try {
      const data = JSON.parse(evt.target.result);
      if (data.meals) meals = data.meals;
      if (data.weeklyPlans) weeklyPlans = data.weeklyPlans;
      saveData();
      renderLibrary();
      renderPlanner();
    } catch (err) {
      alert('Invalid file. Please select a valid backup JSON.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ============================================================
// EVENT LISTENERS
// ============================================================
function setupEventListeners() {
  // Library search
  document.getElementById('lib-search').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderLibrary();
  });

  // Library filters
  document.getElementById('lib-filters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    chip.classList.toggle('active');
    activeFilters = [...document.querySelectorAll('#lib-filters .chip.active')].map(c => c.dataset.cat);
    renderLibrary();
  });

  // Add meal
  document.getElementById('add-meal-btn').addEventListener('click', () => openMealModal(null));

  // Week navigation
  document.getElementById('week-prev').addEventListener('click', () => {
    currentWeekStart.setDate(currentWeekStart.getDate() - 7);
    renderPlanner();
  });
  document.getElementById('week-next').addEventListener('click', () => {
    currentWeekStart.setDate(currentWeekStart.getDate() + 7);
    renderPlanner();
  });
  document.getElementById('week-today').addEventListener('click', () => {
    currentWeekStart = getMonday(new Date());
    renderPlanner();
  });

  // Picker modal
  document.getElementById('picker-search').addEventListener('input', renderPickerList);
  document.getElementById('picker-close').addEventListener('click', closePickerModal);
  document.getElementById('picker-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('picker-modal')) closePickerModal();
  });

  // Meal modal
  document.getElementById('meal-save-btn').addEventListener('click', saveMealFromModal);
  document.getElementById('meal-cancel-btn').addEventListener('click', closeMealModal);
  document.getElementById('meal-close').addEventListener('click', closeMealModal);
  document.getElementById('meal-delete-btn').addEventListener('click', deleteMealFromModal);
  document.getElementById('meal-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('meal-modal')) closeMealModal();
  });

  // Export/Import
  document.getElementById('export-btn').addEventListener('click', exportData);
  document.getElementById('import-input').addEventListener('change', importData);
  document.getElementById('import-btn').addEventListener('click', () => {
    document.getElementById('import-input').click();
  });
}

// ============================================================
// DATE UTILS
// ============================================================
function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function dateKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });
}

function formatDateShort(date) {
  return new Date(date).toLocaleDateString('en-AU', { day: 'numeric', month: 'numeric' });
}

// ============================================================
// STRING UTILS
// ============================================================
function escHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
