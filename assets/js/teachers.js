/**
 * TechLearn Connect - teachers.html 用スクリプト
 * ・モックデータからカード一覧を描画
 * ・キーワード検索、カテゴリフィルタ、対応形式フィルタをJS配列操作で実現（DBを使わない）
 */

// ---- フィルタの状態 ----
const state = {
  keyword: "",
  categories: new Set(), // 空 = 全カテゴリ対象
  formats: new Set(),    // 空 = 全形式対象
  favoritesOnly: false,
};

const categoryLabelMap = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));
const formatLabelMap = Object.fromEntries(FORMATS.map((f) => [f.id, f.label]));

// ---- フィルタボタンを描画 ----
function renderFilterButtons() {
  const categoryContainer = document.getElementById("category-filters");
  categoryContainer.innerHTML = CATEGORIES.map(
    (c) => `
    <button
      type="button"
      data-category="${c.id}"
      class="filter-chip px-4 py-1.5 rounded-full text-sm font-medium border border-navy-100 text-navy-600 hover:border-teal-500 transition-colors"
    >${c.label}</button>
  `
  ).join("");

  const formatContainer = document.getElementById("format-filters");
  formatContainer.innerHTML = FORMATS.map(
    (f) => `
    <button
      type="button"
      data-format="${f.id}"
      class="filter-chip px-4 py-1.5 rounded-full text-sm font-medium border border-navy-100 text-navy-600 hover:border-teal-500 transition-colors"
    >${f.label}</button>
  `
  ).join("");

  categoryContainer.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => toggleChip(btn, state.categories, btn.dataset.category));
  });
  formatContainer.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => toggleChip(btn, state.formats, btn.dataset.format));
  });
}

function toggleChip(btn, set, value) {
  if (set.has(value)) {
    set.delete(value);
    btn.classList.remove("bg-navy-700", "text-cream", "border-navy-700");
    btn.classList.add("border-navy-100", "text-navy-600");
  } else {
    set.add(value);
    btn.classList.add("bg-navy-700", "text-cream", "border-navy-700");
    btn.classList.remove("border-navy-100", "text-navy-600");
  }
  applyFilters();
}

// ---- 講師カードのHTML ----
function renderTeacherCard(t) {
  const initial = t.name.charAt(0);
  const favored = isFavorite(t.id);
  return `
    <div class="relative card-hover-transition group bg-white rounded-xl2 shadow-card hover:shadow-card-hover hover:-translate-y-1 p-6 flex flex-col">
      <a href="detail.html?id=${t.id}" class="absolute inset-0 rounded-xl2" aria-label="${t.name}の詳細を見る"></a>

      <button type="button" data-favorite-id="${t.id}"
        class="favorite-btn absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 shadow-card flex items-center justify-center hover:scale-110 transition-transform"
        aria-label="お気に入りに追加・削除">
        <svg class="w-4 h-4 ${favored ? "text-coral-500" : "text-navy-300"}" fill="${favored ? "currentColor" : "none"}" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
        </svg>
      </button>

      <div class="flex items-start justify-between mb-4 pr-8">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-full flex items-center justify-center text-white font-display font-bold shrink-0"
               style="background:${t.avatarColor}">${initial}</div>
          <div>
            <p class="font-display font-bold text-navy-900 leading-tight">${t.name}</p>
            <p class="text-xs text-navy-400 mt-0.5">${categoryLabelMap[t.category]} ・ ${formatLabelMap[t.format]}</p>
          </div>
        </div>
        <span class="text-xs font-semibold text-amber-600 bg-amber-400/10 px-2 py-1 rounded-full shrink-0">★ ${t.rating}</span>
      </div>

      <p class="text-sm text-navy-600 leading-relaxed mb-4 flex-1">${t.tagline}</p>

      <div class="flex flex-wrap gap-2 mb-5">
        ${t.skills
          .slice(0, 4)
          .map((s) => `<span class="text-xs font-medium px-2.5 py-1 rounded-full bg-teal-50 text-teal-600">${s}</span>`)
          .join("")}
      </div>

      <div class="flex items-center justify-between pt-4 border-t border-navy-100">
        <span class="font-display font-bold text-navy-900">${t.priceLabel}</span>
        <span class="text-xs font-semibold text-coral-500 group-hover:translate-x-0.5 transition-transform">詳細を見る →</span>
      </div>
    </div>
  `;
}

// ---- フィルタ適用 & 再描画 ----
function applyFilters() {
  const kw = state.keyword.trim().toLowerCase();

  const filtered = TEACHERS.filter((t) => {
    const matchesKeyword =
      kw === "" ||
      t.name.toLowerCase().includes(kw) ||
      t.tagline.toLowerCase().includes(kw) ||
      t.skills.some((s) => s.toLowerCase().includes(kw));

    const matchesCategory = state.categories.size === 0 || state.categories.has(t.category);

    const matchesFormat =
      state.formats.size === 0 ||
      state.formats.has(t.format) ||
      (t.format === "both" && (state.formats.has("online") || state.formats.has("onsite")));

    const matchesFavorite = !state.favoritesOnly || isFavorite(t.id);

    return matchesKeyword && matchesCategory && matchesFormat && matchesFavorite;
  });

  const grid = document.getElementById("teacher-grid");
  const emptyState = document.getElementById("empty-state");
  const resultCount = document.getElementById("result-count");

  if (filtered.length === 0) {
    grid.classList.add("hidden");
    emptyState.classList.remove("hidden");
    emptyState.classList.add("flex");
  } else {
    grid.classList.remove("hidden");
    emptyState.classList.add("hidden");
    emptyState.classList.remove("flex");
    grid.innerHTML = filtered.map(renderTeacherCard).join("");
  }

  resultCount.textContent = `${filtered.length}件の講師が見つかりました（全${TEACHERS.length}件中）`;
}

// ---- リセット ----
function resetFilters() {
  state.keyword = "";
  state.categories.clear();
  state.formats.clear();
  state.favoritesOnly = false;
  document.getElementById("keyword-input").value = "";
  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.classList.remove("bg-navy-700", "text-cream", "border-navy-700");
    btn.classList.add("border-navy-100", "text-navy-600");
  });
  const favToggle = document.getElementById("favorites-only-toggle");
  if (favToggle) {
    favToggle.classList.remove("bg-coral-500", "text-white", "border-coral-500");
    favToggle.classList.add("border-navy-100", "text-navy-600");
  }
  applyFilters();
}

// ---- 講師登録フォーム（チャレンジ要件） ----
function initRegisterForm() {
  const container = document.getElementById("register-form-container");
  if (!container) return;

  const fieldsHtml = REGISTER_FORM_FIELDS.map((field) => {
    const requiredMark = `<span class="text-coral-500 ml-0.5">*</span>`;
    const commonClass =
      "w-full px-3.5 py-2.5 rounded-lg border border-navy-600 bg-navy-600 text-cream placeholder-navy-100 focus:bg-navy-600 focus:border-coral-500 outline-none transition-colors text-sm";

    let inputEl;
    if (field.type === "select") {
      const optionsHtml = field.options
        .map((opt) => `<option value="${opt.id}" class="text-navy-900">${opt.label}</option>`)
        .join("");
      inputEl = `<select id="${field.id}" name="${field.id}" class="${commonClass}"><option value="" class="text-navy-900">選択してください</option>${optionsHtml}</select>`;
    } else if (field.type === "textarea") {
      inputEl = `<textarea id="${field.id}" name="${field.id}" placeholder="${field.placeholder}" rows="3" class="${commonClass}"></textarea>`;
    } else {
      inputEl = `<input type="${field.type}" id="${field.id}" name="${field.id}" placeholder="${field.placeholder}" class="${commonClass}" />`;
    }

    return `
      <div class="text-left">
        <label for="${field.id}" class="block text-xs font-semibold text-navy-100 mb-1.5">${field.label}${requiredMark}</label>
        ${inputEl}
        <p class="field-error hidden text-xs text-coral-400 mt-1">この項目は必須です。</p>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <form id="register-form" novalidate class="grid sm:grid-cols-2 gap-4 text-left">
      ${fieldsHtml}
      <div class="sm:col-span-2 flex justify-center mt-2">
        <button type="submit" class="px-8 py-3 rounded-full bg-coral-500 text-white font-semibold hover:bg-coral-600 transition-colors">
          この内容で登録する
        </button>
      </div>
    </form>
  `;

  document.getElementById("register-form").addEventListener("submit", handleRegisterSubmit);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const form = e.target;
  let isValid = true;

  REGISTER_FORM_FIELDS.forEach((field) => {
    const input = form.querySelector(`#${field.id}`);
    const errorEl = input.closest("div").querySelector(".field-error");
    const value = input.value.trim();
    const fieldValid = !(field.required && value === "");

    if (!fieldValid) {
      isValid = false;
      input.classList.add("border-coral-500");
      errorEl.classList.remove("hidden");
    } else {
      input.classList.remove("border-coral-500");
      errorEl.classList.add("hidden");
    }
  });

  if (!isValid) return;

  const newTeacher = {
    id: generateTeacherId(),
    name: form.querySelector("#regName").value.trim(),
    avatarColor: AVATAR_COLOR_POOL[Math.floor(Math.random() * AVATAR_COLOR_POOL.length)],
    category: form.querySelector("#regCategory").value,
    skills: form
      .querySelector("#regSkills")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    tagline: form.querySelector("#regTagline").value.trim(),
    format: form.querySelector("#regFormat").value,
    priceLabel: form.querySelector("#regPrice").value.trim(),
    priceValue: 0,
    rating: 5.0,
    reviewCount: 0,
    bio: form.querySelector("#regBio").value.trim(),
    achievements: [],
    curriculum: [],
    reviews: [],
  };

  TEACHERS.push(newTeacher);
  saveCustomTeacher(newTeacher);

  form.reset();
  applyFilters();
  showRegisterSuccessModal();
}

function showRegisterSuccessModal() {
  const modal = document.getElementById("register-success-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function hideRegisterSuccessModal() {
  const modal = document.getElementById("register-success-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  document.getElementById("teacher-grid").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---- 初期化 ----
document.addEventListener("DOMContentLoaded", () => {
  renderFilterButtons();
  applyFilters();

  document.getElementById("keyword-input").addEventListener("input", (e) => {
    state.keyword = e.target.value;
    applyFilters();
  });

  document.getElementById("reset-filters").addEventListener("click", resetFilters);
  document.getElementById("empty-reset").addEventListener("click", resetFilters);

  // お気に入りのみ表示トグル
  const favToggle = document.getElementById("favorites-only-toggle");
  if (favToggle) {
    favToggle.addEventListener("click", () => {
      state.favoritesOnly = !state.favoritesOnly;
      if (state.favoritesOnly) {
        favToggle.classList.add("bg-coral-500", "text-white", "border-coral-500");
        favToggle.classList.remove("border-navy-100", "text-navy-600");
      } else {
        favToggle.classList.remove("bg-coral-500", "text-white", "border-coral-500");
        favToggle.classList.add("border-navy-100", "text-navy-600");
      }
      applyFilters();
    });
  }

  // 講師カード内のお気に入りボタン（イベント委譲：カードは再描画されるため）
  document.getElementById("teacher-grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".favorite-btn");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(btn.dataset.favoriteId);
    applyFilters();
  });

  initRegisterForm();

  const registerModalClose = document.getElementById("register-modal-close");
  const registerModalBackdrop = document.getElementById("register-modal-backdrop");
  if (registerModalClose) registerModalClose.addEventListener("click", hideRegisterSuccessModal);
  if (registerModalBackdrop) registerModalBackdrop.addEventListener("click", hideRegisterSuccessModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideRegisterSuccessModal();
  });
});
