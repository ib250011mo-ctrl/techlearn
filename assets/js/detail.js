/**
 * TechLearn Connect - detail.html 用スクリプト
 * ・URLクエリ（?id=xxx）から対象講師を特定し、プロフィール詳細を描画
 * ・お仕事依頼フォームを動的に生成し、送信時はモック処理（alert()不使用のモーダル表示）
 */

const categoryLabelMap2 = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));
const formatLabelMap2 = Object.fromEntries(FORMATS.map((f) => [f.id, f.label]));

function getTeacherFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return TEACHERS.find((t) => t.id === id);
}

function starString(rating) {
  const rounded = Math.round(rating);
  return "★".repeat(rounded) + "☆".repeat(5 - rounded);
}

function renderDetail(teacher) {
  document.title = `${teacher.name} | TechLearn Connect`;

  document.getElementById("detail-avatar").textContent = teacher.name.charAt(0);
  document.getElementById("detail-avatar").style.background = teacher.avatarColor;

  document.getElementById("detail-name").textContent = teacher.name;
  document.getElementById("detail-rating").textContent = `★ ${teacher.rating}（${teacher.reviewCount}件）`;
  document.getElementById("detail-meta").textContent =
    `${categoryLabelMap2[teacher.category]} ・ ${formatLabelMap2[teacher.format]}`;
  document.getElementById("detail-tagline").textContent = teacher.tagline;
  document.getElementById("detail-price").textContent = `参考費用目安：${teacher.priceLabel}`;
  document.getElementById("detail-bio").textContent = teacher.bio;

  document.getElementById("detail-skills").innerHTML = teacher.skills
    .map((s) => `<span class="text-xs font-medium px-2.5 py-1 rounded-full bg-teal-50 text-teal-600">${s}</span>`)
    .join("");

  document.getElementById("detail-achievements").innerHTML = teacher.achievements
    .map(
      (a) => `
      <li class="flex gap-3 text-sm text-navy-600 leading-relaxed">
        <svg class="w-4 h-4 text-coral-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
        <span>${a}</span>
      </li>`
    )
    .join("");

  document.getElementById("detail-curriculum").innerHTML = teacher.curriculum
    .map(
      (c) => `
      <li class="flex gap-3 text-sm text-navy-600 leading-relaxed">
        <svg class="w-4 h-4 text-teal-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6l4 2" /><circle cx="12" cy="12" r="9" stroke-width="2" /></svg>
        <span>${c}</span>
      </li>`
    )
    .join("");

  const reviewsContainer = document.getElementById("detail-reviews");
  renderReviewsList(teacher);

  renderContactForm(teacher);
}

function renderReviewsList(teacher) {
  const reviewsContainer = document.getElementById("detail-reviews");
  const allReviews = [...teacher.reviews, ...getStoredReviews(teacher.id)];

  if (allReviews.length > 0) {
    reviewsContainer.innerHTML = allReviews
      .map(
        (r) => `
        <div class="border border-navy-100 rounded-xl p-4">
          <div class="flex items-center justify-between mb-1.5">
            <p class="text-sm font-semibold text-navy-900">${r.name}</p>
            <span class="text-amber-500 text-sm">${starString(r.rating)}</span>
          </div>
          <p class="text-sm text-navy-600 leading-relaxed">${r.comment}</p>
        </div>`
      )
      .join("");
  } else {
    reviewsContainer.innerHTML = `<p class="text-sm text-navy-400">まだ受講者の声はありません。</p>`;
  }
}

// ---- お仕事依頼フォームを動的生成 ----
function renderContactForm(teacher) {
  const form = document.getElementById("contact-form");

  const fieldsHtml = CONTACT_FORM_FIELDS.map((field) => {
    const requiredMark = field.required
      ? `<span class="text-coral-500 ml-0.5">*</span>`
      : `<span class="text-navy-400 font-normal ml-1">(任意)</span>`;

    const commonAttrs = `id="${field.id}" name="${field.id}" placeholder="${field.placeholder}"
      class="w-full px-3.5 py-2.5 rounded-lg border border-navy-100 bg-cream focus:bg-white focus:border-coral-500 outline-none transition-colors text-sm"`;

    const inputEl =
      field.type === "textarea"
        ? `<textarea ${commonAttrs} rows="4"></textarea>`
        : `<input type="${field.type}" ${commonAttrs} />`;

    return `
      <div>
        <label for="${field.id}" class="block text-xs font-semibold text-navy-600 mb-1.5">${field.label}${requiredMark}</label>
        ${inputEl}
        <p class="field-error hidden text-xs text-coral-600 mt-1">この項目は必須です。</p>
      </div>
    `;
  }).join("");

  form.innerHTML = `
    <input type="hidden" name="teacherId" value="${teacher.id}" />
    ${fieldsHtml}
    <button type="submit"
      class="w-full py-3.5 rounded-full bg-coral-500 text-white font-semibold hover:bg-coral-600 transition-colors mt-2">
      この内容で送信する
    </button>
    <p class="text-xs text-navy-400 text-center mt-2">
      ※本プロトタイプでは実際に送信されません（モック動作）
    </p>
  `;

  form.addEventListener("submit", handleFormSubmit);
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  let isValid = true;

  CONTACT_FORM_FIELDS.forEach((field) => {
    const input = form.querySelector(`#${field.id}`);
    const errorEl = input.closest("div").querySelector(".field-error");
    const value = input.value.trim();

    let fieldValid = true;
    if (field.required && value === "") {
      fieldValid = false;
    }
    if (field.type === "email" && value !== "") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) fieldValid = false;
    }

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

  showSuccessModal();
  form.reset();
}

// ---- 送信完了モーダル ----
function showSuccessModal() {
  const modal = document.getElementById("success-modal");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function hideSuccessModal() {
  const modal = document.getElementById("success-modal");
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// ---- レビュー投稿（チャレンジ要件） ----
let selectedReviewRating = 5;

function renderStarInput() {
  const container = document.getElementById("review-star-input");
  container.innerHTML = [1, 2, 3, 4, 5]
    .map(
      (n) => `
    <button type="button" data-star="${n}"
      class="star-btn w-7 h-7 flex items-center justify-center text-lg transition-colors ${
        n <= selectedReviewRating ? "text-amber-500" : "text-navy-200"
      }">★</button>`
    )
    .join("");

  container.querySelectorAll(".star-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedReviewRating = parseInt(btn.dataset.star, 10);
      renderStarInput();
    });
  });
}

function initReviewForm(teacher) {
  renderStarInput();
  const form = document.getElementById("review-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("reviewName");
    const commentInput = document.getElementById("reviewComment");
    const errorEl = document.getElementById("review-error");
    const comment = commentInput.value.trim();

    if (comment === "") {
      commentInput.classList.add("border-coral-500");
      errorEl.classList.remove("hidden");
      return;
    }
    commentInput.classList.remove("border-coral-500");
    errorEl.classList.add("hidden");

    const review = {
      name: nameInput.value.trim() || "匿名希望",
      rating: selectedReviewRating,
      comment,
    };
    saveReview(teacher.id, review);
    renderReviewsList(teacher);

    form.reset();
    selectedReviewRating = 5;
    renderStarInput();
  });
}

// ---- お気に入りボタン（チャレンジ要件） ----
function initFavoriteButton(teacher) {
  const btn = document.getElementById("detail-favorite-btn");
  const icon = document.getElementById("detail-favorite-icon");

  function updateIcon() {
    const fav = isFavorite(teacher.id);
    icon.classList.toggle("text-coral-500", fav);
    icon.classList.toggle("text-navy-300", !fav);
    icon.setAttribute("fill", fav ? "currentColor" : "none");
  }

  updateIcon();
  btn.addEventListener("click", () => {
    toggleFavorite(teacher.id);
    updateIcon();
  });
}

// ---- ログイン必須モーダル（未ログイン時に詳細内容をブロック） ----
function initLoginGate() {
  const user = getCurrentUser();
  const content = document.getElementById("detail-content");
  const gateModal = document.getElementById("login-gate-modal");
  const loginBtn = document.getElementById("login-gate-login-btn");

  if (user) {
    // ログイン済みなら何もしない（通常表示）
    return;
  }

  // 現在のページに戻って来られるよう、ログインリンクにredirectパラメータを付与
  loginBtn.href = "login.html?redirect=" + encodeURIComponent(window.location.pathname + window.location.search);

  content.classList.add("blur-sm", "select-none", "pointer-events-none");
  content.setAttribute("aria-hidden", "true");
  gateModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

// ---- 初期化 ----
document.addEventListener("DOMContentLoaded", () => {
  const teacher = getTeacherFromUrl();

  if (!teacher) {
    document.getElementById("not-found").classList.remove("hidden");
    return;
  }

  document.getElementById("detail-content").classList.remove("hidden");
  document.getElementById("detail-content").classList.add("grid");
  renderDetail(teacher);
  initReviewForm(teacher);
  initFavoriteButton(teacher);
  initLoginGate();

  document.getElementById("modal-close").addEventListener("click", hideSuccessModal);
  document.getElementById("modal-backdrop").addEventListener("click", hideSuccessModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideSuccessModal();
  });
});
