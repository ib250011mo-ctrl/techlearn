/**
 * TechLearn Connect - Mock Data
 * DBサーバーを使わず、フロントエンド内で完結させるためのモックデータ。
 * teachers.html / detail.html から共通で読み込んで使用する。
 */

// ---- カテゴリ定義（フィルタボタンの表示順にも使用） ----
const CATEGORIES = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "infra", label: "Infrastructure" },
  { id: "uiux", label: "UI/UX Design" },
  { id: "aidata", label: "AI/Data Science" },
];

// ---- 対応形式定義 ----
const FORMATS = [
  { id: "online", label: "オンライン" },
  { id: "onsite", label: "対面" },
  { id: "both", label: "オンライン / 対面 両方" },
];

// ---- 講師モックデータ（最低5名 → 8名用意） ----
const TEACHERS = [
  {
    id: "t001",
    name: "佐藤 玲奈",
    avatarColor: "#FF6B4A",
    category: "frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    tagline: "「動くコード」ではなく「読めるコード」を教えます。",
    format: "both",
    priceLabel: "¥12,000 / 時間",
    priceValue: 12000,
    rating: 4.8,
    reviewCount: 23,
    bio: "大手SaaS企業でフロントエンドリードを5年経験後、独立。React/Next.jsを用いたモダンなUI開発を得意とし、コンポーネント設計や状態管理のベストプラクティスを実務ベースで指導します。新卒研修から中堅エンジニアのスキルアップまで幅広く対応。",
    achievements: [
      "社内新人研修（React基礎）年間4クール担当・累計120名指導",
      "Frontend Conference 2025 登壇「実践コンポーネント設計」",
      "技術書典にてReact設計本を頒布（電子版DL数2,000+）",
    ],
    curriculum: [
      "React基礎〜実践ハンズオン（3日間）",
      "TypeScript導入研修（設計パターン中心）",
      "コンポーネント設計・レビュー会（半日）",
    ],
    reviews: [
      { name: "T社 人事担当", rating: 5, comment: "説明が分かりやすく、未経験メンバーも最後までついていけました。" },
      { name: "個人受講者", rating: 4, comment: "実務で使えるTipsが多く満足です。" },
    ],
  },
  {
    id: "t002",
    name: "田中 悠斗",
    avatarColor: "#3BA99C",
    category: "backend",
    skills: ["Go", "Docker", "PostgreSQL", "gRPC"],
    tagline: "堅牢でスケールするバックエンド設計を、一緒に手を動かしながら。",
    format: "online",
    priceLabel: "¥15,000 / 時間",
    priceValue: 15000,
    rating: 4.9,
    reviewCount: 31,
    bio: "決済系スタートアップにてバックエンドアーキテクトを7年務める。Goを中心としたマイクロサービス設計・運用の知見が豊富で、実際の障害対応事例をベースにした実践的な研修に定評があります。",
    achievements: [
      "決済基盤のマイクロサービス化プロジェクトをリード（月間処理1億件規模）",
      "Go Conference 2024 登壇「実務で失敗しないgRPC設計」",
      "企業向けバックエンド研修 累計15社導入",
    ],
    curriculum: [
      "Goによるマイクロサービス設計基礎（2日間）",
      "Docker/Kubernetes実践ハンズオン",
      "障害対応シミュレーション研修",
    ],
    reviews: [
      { name: "M社 開発部長", rating: 5, comment: "実際の障害事例をもとにした研修が非常に実践的でした。" },
    ],
  },
  {
    id: "t003",
    name: "鈴木 美咲",
    avatarColor: "#F2A93B",
    category: "uiux",
    skills: ["Figma", "Design System", "ユーザビリティテスト"],
    tagline: "「なぜそのデザインか」を言語化できるチームをつくります。",
    format: "both",
    priceLabel: "¥10,000 / 時間",
    priceValue: 10000,
    rating: 4.7,
    reviewCount: 18,
    bio: "事業会社のデザインシステム構築を複数社支援。エンジニアとデザイナーの橋渡しを得意とし、非デザイナー向けのUI/UX研修も多数実施。Figmaを使った実践的なワークショップ形式が好評です。",
    achievements: [
      "大手EC企業のデザインシステム構築を主導（コンポーネント数200+）",
      "デザイン思考ワークショップ 累計40回開催",
      "Design Matters Tokyo 登壇",
    ],
    curriculum: [
      "非デザイナー向けUI/UX基礎研修（1日）",
      "Figmaを使ったデザインシステム構築ワークショップ",
      "ユーザビリティテスト実践講座",
    ],
    reviews: [
      { name: "エンジニア受講者", rating: 5, comment: "エンジニア視点でも理解しやすい説明でした。" },
      { name: "PM受講者", rating: 4, comment: "ワークショップ形式で飽きずに学べました。" },
    ],
  },
  {
    id: "t004",
    name: "山本 直樹",
    avatarColor: "#1E2749",
    category: "infra",
    skills: ["AWS", "Terraform", "Kubernetes", "CI/CD"],
    tagline: "本番運用で泣かないインフラを、基礎から積み上げます。",
    format: "onsite",
    priceLabel: "¥18,000 / 時間",
    priceValue: 18000,
    rating: 4.6,
    reviewCount: 12,
    bio: "SIerにて15年インフラ構築に従事後、クラウドインフラ専門のフリーランスへ。AWS上でのIaC（Terraform）導入や、CI/CDパイプライン構築の研修を数多く手掛けています。",
    achievements: [
      "金融系企業のAWS移行プロジェクトを技術統括として完遂",
      "AWS認定ソリューションアーキテクト プロフェッショナル保持",
      "社内インフラ研修プログラムを3社で設計・実施",
    ],
    curriculum: [
      "AWS基礎〜実践（Terraformハンズオン込み）3日間",
      "CI/CDパイプライン構築研修",
      "本番障害対応・監視設計ワークショップ",
    ],
    reviews: [
      { name: "インフラ担当者", rating: 5, comment: "対面ならではの質問しやすさがよかったです。" },
    ],
  },
  {
    id: "t005",
    name: "小林 綾",
    avatarColor: "#8B5CF6",
    category: "aidata",
    skills: ["Python", "機械学習", "LLM活用", "データ分析基盤"],
    tagline: "『AIを使う』から『AIを設計する』へレベルアップする研修。",
    format: "online",
    priceLabel: "¥16,000 / 時間",
    priceValue: 16000,
    rating: 4.9,
    reviewCount: 27,
    bio: "AI系スタートアップでデータサイエンティストとして従事。生成AI活用の業務導入コンサルティングと合わせ、企業のリスキリング研修を数多く担当。実データを使ったハンズオン形式を重視しています。",
    achievements: [
      "生成AI業務導入コンサルティング 累計20社支援",
      "PyCon JP 2025 登壇「実務で使えるLLM活用パターン」",
      "社内AIリテラシー研修 累計500名以上指導",
    ],
    curriculum: [
      "生成AI業務活用リテラシー研修（半日）",
      "Pythonによるデータ分析基礎（2日間）",
      "LLM活用アプリ開発ハンズオン",
    ],
    reviews: [
      { name: "企業DX推進担当", rating: 5, comment: "現場ですぐ使えるプロンプト設計まで教えてもらえました。" },
      { name: "個人受講者", rating: 5, comment: "初心者にも分かりやすい進行でした。" },
    ],
  },
  {
    id: "t006",
    name: "中村 健太",
    avatarColor: "#EC4899",
    category: "frontend",
    skills: ["Vue.js", "Nuxt", "アクセシビリティ"],
    tagline: "誰もが使いやすいWebを、チーム全員でつくれるように。",
    format: "both",
    priceLabel: "¥11,000 / 時間",
    priceValue: 11000,
    rating: 4.5,
    reviewCount: 9,
    bio: "受託開発会社にてVue.js/Nuxtを用いたプロダクト開発を8年経験。Webアクセシビリティの専門知識を活かし、実装レベルでの改善方法を指導する研修を提供しています。",
    achievements: [
      "官公庁系サイトのアクセシビリティ改善プロジェクトを主導",
      "Vue Fes Japan 登壇",
      "アクセシビリティ研修 累計8社導入",
    ],
    curriculum: [
      "Vue.js/Nuxt実践研修（2日間）",
      "Webアクセシビリティ基礎〜実装ハンズオン",
    ],
    reviews: [
      { name: "受託開発会社 担当者", rating: 4, comment: "アクセシビリティの観点は社内に無かったので勉強になりました。" },
    ],
  },
  {
    id: "t007",
    name: "伊藤 沙耶",
    avatarColor: "#10B981",
    category: "backend",
    skills: ["Java", "Spring Boot", "オブジェクト指向設計"],
    tagline: "『動くけど読めないコード』から卒業させます。",
    format: "onsite",
    priceLabel: "¥13,000 / 時間",
    priceValue: 13000,
    rating: 4.6,
    reviewCount: 15,
    bio: "SIerにてJava/Spring Bootを用いた基幹システム開発を10年経験。新卒エンジニア向けのオブジェクト指向設計研修を専門とし、演習中心のカリキュラムで実装力を鍛えます。",
    achievements: [
      "新卒エンジニア研修（Java基礎〜設計）年間5クール担当",
      "社内技術ブログにて設計パターン解説シリーズを連載",
    ],
    curriculum: [
      "Java基礎〜オブジェクト指向設計研修（5日間）",
      "Spring Boot実践ハンズオン",
      "コードレビュー演習ワークショップ",
    ],
    reviews: [
      { name: "新卒研修担当者", rating: 5, comment: "演習量が多く、実装力がしっかり身につきました。" },
    ],
  },
  {
    id: "t008",
    name: "渡辺 蓮",
    avatarColor: "#0EA5E9",
    category: "infra",
    skills: ["セキュリティ", "AWS", "SRE"],
    tagline: "『とりあえず動く』から『安心して任せられる』基盤へ。",
    format: "online",
    priceLabel: "¥17,000 / 時間",
    priceValue: 17000,
    rating: 4.7,
    reviewCount: 11,
    bio: "セキュリティベンダーでSREとして従事後、独立。クラウドセキュリティ診断とSRE文化の導入研修を組み合わせた、実践的なプログラムを提供しています。",
    achievements: [
      "クラウドセキュリティ診断 累計30社実施",
      "SRE NEXT 登壇「SRE文化を根付かせる研修設計」",
    ],
    curriculum: [
      "クラウドセキュリティ基礎研修（1日）",
      "SRE入門ワークショップ（障害対応演習込み）",
    ],
    reviews: [
      { name: "情シス担当者", rating: 5, comment: "セキュリティの勘所が分かりやすく整理されていました。" },
    ],
  },
];

// ---- お仕事依頼フォームの入力項目定義 ----
const CONTACT_FORM_FIELDS = [
  { id: "companyName", label: "依頼者名（企業名・個人名）", type: "text", placeholder: "例）株式会社サンプル / 山田太郎", required: true },
  { id: "email", label: "連絡先メールアドレス", type: "email", placeholder: "例）taro.yamada@example.com", required: true },
  { id: "theme", label: "希望の研修テーマ", type: "text", placeholder: "例）React基礎研修（新卒エンジニア向け）", required: true },
  { id: "schedule", label: "予定時期", type: "text", placeholder: "例）2026年8月上旬 / 未定", required: false },
  { id: "budget", label: "予算", type: "text", placeholder: "例）30万円程度 / 応相談", required: false },
  { id: "message", label: "メッセージ", type: "textarea", placeholder: "研修の目的、対象人数、ご要望などをご記入ください。", required: true },
];

// ---- 講師登録フォームの入力項目定義（チャレンジ要件） ----
const REGISTER_FORM_FIELDS = [
  { id: "regName", label: "お名前", type: "text", placeholder: "例）山田 太郎", required: true },
  { id: "regCategory", label: "得意なカテゴリ", type: "select", options: CATEGORIES, required: true },
  { id: "regFormat", label: "対応形式", type: "select", options: FORMATS, required: true },
  { id: "regSkills", label: "主要なスキルタグ（カンマ区切り）", type: "text", placeholder: "例）React, TypeScript, Figma", required: true },
  { id: "regTagline", label: "講師の一言アピール", type: "text", placeholder: "例）実務直結のハンズオン研修が得意です。", required: true },
  { id: "regPrice", label: "参考費用目安", type: "text", placeholder: "例）¥10,000 / 時間", required: true },
  { id: "regBio", label: "自己紹介・経歴", type: "textarea", placeholder: "経歴やこれまでの実績を簡単にご記入ください。", required: true },
];

// ---- ユーティリティ：お気に入り（LocalStorage・チャレンジ要件） ----
const FAVORITES_KEY = "techlearn_favorites";

function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function toggleFavorite(teacherId) {
  const favs = getFavorites();
  const idx = favs.indexOf(teacherId);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(teacherId);
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  return favs;
}

function isFavorite(teacherId) {
  return getFavorites().includes(teacherId);
}

// ---- ユーティリティ：講師登録（LocalStorage・チャレンジ要件） ----
const CUSTOM_TEACHERS_KEY = "techlearn_custom_teachers";
const AVATAR_COLOR_POOL = ["#FF6B4A", "#3BA99C", "#F2A93B", "#1E2749", "#8B5CF6", "#EC4899", "#10B981", "#0EA5E9"];

function loadCustomTeachersIntoState() {
  try {
    const raw = localStorage.getItem(CUSTOM_TEACHERS_KEY);
    if (!raw) return;
    const custom = JSON.parse(raw);
    custom.forEach((t) => {
      if (!TEACHERS.some((existing) => existing.id === t.id)) {
        TEACHERS.push(t);
      }
    });
  } catch {
    // 壊れたデータは無視する
  }
}

function saveCustomTeacher(teacher) {
  try {
    const raw = localStorage.getItem(CUSTOM_TEACHERS_KEY);
    const custom = raw ? JSON.parse(raw) : [];
    custom.push(teacher);
    localStorage.setItem(CUSTOM_TEACHERS_KEY, JSON.stringify(custom));
  } catch {
    // 保存できなくても致命的ではないため無視する
  }
}

function generateTeacherId() {
  return "tc" + Date.now().toString(36);
}

// ページ読み込み時に、過去に登録されたモック講師をTEACHERSへマージする
loadCustomTeachersIntoState();

// ---- ユーティリティ：簡易レビュー投稿（LocalStorage・チャレンジ要件） ----
function getStoredReviews(teacherId) {
  try {
    const raw = localStorage.getItem("techlearn_reviews_" + teacherId);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveReview(teacherId, review) {
  try {
    const reviews = getStoredReviews(teacherId);
    reviews.push(review);
    localStorage.setItem("techlearn_reviews_" + teacherId, JSON.stringify(reviews));
  } catch {
    // 保存できなくても致命的ではないため無視する
  }
}

// ---- ユーザー（ログイン機能用モックデータ） ----
// role: "instructor"（講師） / "company"（企業・個人）
const USERS = [
  {
    id: "u001",
    email: "instructor@demo.techlearn.jp",
    password: "demo1234",
    role: "instructor",
    name: "佐藤 玲奈",
    teacherId: "t001",
  },
  {
    id: "u002",
    email: "company@demo.techlearn.jp",
    password: "demo1234",
    role: "company",
    name: "株式会社サンプル",
  },
];

// ---- ユーティリティ：ログインセッション（LocalStorage） ----
const AUTH_SESSION_KEY = "techlearn_session";

function findUserByEmail(email) {
  return USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}

// 成功時: { ok: true, user }　失敗時: { ok: false, message }
function loginWithCredentials(email, password, role) {
  const user = findUserByEmail(email);
  if (!user) {
    return { ok: false, message: "このメールアドレスは登録されていません。" };
  }
  if (user.password !== password) {
    return { ok: false, message: "パスワードが正しくありません。" };
  }
  if (user.role !== role) {
    return { ok: false, message: "選択した役割のアカウントと一致しません。タブを切り替えてお試しください。" };
  }

  const sessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    teacherId: user.teacherId || null,
  };

  try {
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionUser));
  } catch {
    // 保存できなくてもログイン結果自体は返す
  }

  return { ok: true, user: sessionUser };
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function logoutUser() {
  try {
    localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // 無視する
  }
}
