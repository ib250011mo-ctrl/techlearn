/**
 * TechLearn Connect - 認証まわり（モック）
 * 1. 全ページ共通：ヘッダーのログイン状態表示（ログイン中は名前＋ログアウト、未ログインはログインリンク）
 * 2. login.html 専用：役割タブの切り替え、フォームのバリデーション、デモログイン
 */

// ---- 1. ヘッダーのログイン状態表示（全ページ共通） ----
function renderAuthStatus() {
  const desktopSlot = document.getElementById("auth-slot");
  const mobileSlot = document.getElementById("auth-slot-mobile");
  if (!desktopSlot && !mobileSlot) return; // 該当要素が無いページでは何もしない

  const user = getCurrentUser();

  const desktopHtml = user
    ? `<span class="text-navy-600">${escapeHtml(user.name)}さん</span>
       <button id="logout-btn" type="button" class="font-semibold text-coral-500 hover:text-coral-600 transition-colors">ログアウト</button>`
    : `<a href="login.html" class="font-semibold text-navy-600 hover:text-coral-500 transition-colors">ログイン</a>`;

  const mobileHtml = user
    ? `<button id="logout-btn-mobile" type="button" class="font-semibold text-coral-500">ログアウト</button>`
    : `<a href="login.html" class="font-semibold text-navy-600">ログイン</a>`;

  if (desktopSlot) desktopSlot.innerHTML = desktopHtml;
  if (mobileSlot) mobileSlot.innerHTML = mobileHtml;

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);
  const logoutBtnMobile = document.getElementById("logout-btn-mobile");
  if (logoutBtnMobile) logoutBtnMobile.addEventListener("click", handleLogout);
}

function handleLogout() {
  logoutUser();
  window.location.href = "index.html";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", renderAuthStatus);

// ---- 2. login.html 専用ロジック ----
let selectedRole = "instructor";

// ---- redirectパラメータの安全な取得（オープンリダイレクト対策：相対的な.htmlパスのみ許可） ----
function getRedirectTarget() {
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get("redirect");
  if (redirect && /^[a-zA-Z0-9_\-./]+\.html(\?[^\s]*)?$/.test(redirect) && !redirect.includes("//")) {
    return redirect;
  }
  return "index.html";
}

function initLoginPage() {
  const form = document.getElementById("login-form");
  if (!form) return; // login.html以外では何もしない

  // 既にログイン済みなら、元のページ（またはトップ）へ
  if (getCurrentUser()) {
    window.location.href = getRedirectTarget();
    return;
  }

  const tabInstructor = document.getElementById("tab-instructor");
  const tabCompany = document.getElementById("tab-company");
  const demoEmailHint = document.getElementById("demo-email-hint");

  function setRole(role) {
    selectedRole = role;
    const isInstructor = role === "instructor";

    tabInstructor.classList.toggle("bg-navy-700", isInstructor);
    tabInstructor.classList.toggle("text-cream", isInstructor);
    tabInstructor.classList.toggle("text-navy-400", !isInstructor);

    tabCompany.classList.toggle("bg-navy-700", !isInstructor);
    tabCompany.classList.toggle("text-cream", !isInstructor);
    tabCompany.classList.toggle("text-navy-400", isInstructor);

    demoEmailHint.textContent = isInstructor
      ? "instructor@demo.techlearn.jp"
      : "company@demo.techlearn.jp";

    hideError();
  }

  tabInstructor.addEventListener("click", () => setRole("instructor"));
  tabCompany.addEventListener("click", () => setRole("company"));

  document.getElementById("demo-login-btn").addEventListener("click", () => {
    const demo =
      selectedRole === "instructor"
        ? { email: "instructor@demo.techlearn.jp", password: "demo1234" }
        : { email: "company@demo.techlearn.jp", password: "demo1234" };

    document.getElementById("email-input").value = demo.email;
    document.getElementById("password-input").value = demo.password;
    submitLogin(demo.email, demo.password);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email-input").value.trim();
    const password = document.getElementById("password-input").value;
    submitLogin(email, password);
  });

  setRole("instructor");
}

function submitLogin(email, password) {
  hideError();
  clearFieldErrors();

  const emailInput = document.getElementById("email-input");
  const passwordInput = document.getElementById("password-input");
  let hasFieldError = false;

  if (!isValidEmail(email)) {
    markFieldError(emailInput, "email-error", "メールアドレスの形式が正しくありません。");
    hasFieldError = true;
  }
  if (!password) {
    markFieldError(passwordInput, "password-error", "パスワードを入力してください。");
    hasFieldError = true;
  }
  if (hasFieldError) return;

  const result = loginWithCredentials(email, password, selectedRole);
  if (!result.ok) {
    showError(result.message);
    return;
  }

  window.location.href = getRedirectTarget();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function markFieldError(inputEl, errorId, message) {
  inputEl.classList.add("border-coral-500");
  const errorEl = document.getElementById(errorId);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  }
}

function clearFieldErrors() {
  ["email-input", "password-input"].forEach((id) => {
    document.getElementById(id).classList.remove("border-coral-500");
  });
  ["email-error", "password-error"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
}

function showError(message) {
  const el = document.getElementById("login-error");
  if (!el) return;
  el.textContent = message;
  el.classList.remove("hidden");
}

function hideError() {
  const el = document.getElementById("login-error");
  if (!el) return;
  el.classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", initLoginPage);
