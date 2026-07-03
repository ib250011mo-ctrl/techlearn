/**
 * TechLearn Connect - Tailwind Design Tokens
 * 各HTMLで Tailwind CDN の後に読み込むことで、全画面で同じデザインシステムを共有する。
 *
 * カラーコンセプト：
 * - navy       : ブランドのベースカラー。信頼感・専門性を表現（見出し、ヘッダー、テキスト）
 * - coral      : アクションを促すアクセント。CTAボタンなど「動いてほしい場所」に限定使用
 * - teal       : カテゴリタグ・補助的な強調に使用するセカンダリアクセント
 * - amber      : 費用・評価（★）など「数字・価値」を示す箇所に使用
 * - cream      : 背景色。白すぎない、紙のような温かみのある下地
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF1F7",
          100: "#D6DCEA",
          400: "#4A5A85",
          600: "#2C3B63",
          700: "#1E2749",
          900: "#12172E",
        },
        coral: {
          50: "#FFEDE8",
          400: "#FF8B6E",
          500: "#FF6B4A",
          600: "#E5502F",
        },
        teal: {
          50: "#E8F5F3",
          400: "#5CC2B3",
          500: "#3BA99C",
          600: "#2C8579",
        },
        amber: {
          400: "#F5BE66",
          500: "#F2A93B",
          600: "#D68C1E",
        },
        cream: {
          DEFAULT: "#FBF9F6",
          100: "#F5F1EA",
        },
      },
      fontFamily: {
        display: ["Sora", "Noto Sans JP", "sans-serif"],
        body: ["Noto Sans JP", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(30, 39, 73, 0.08)",
        "card-hover": "0 8px 24px rgba(30, 39, 73, 0.14)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
};
