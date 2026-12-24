/* =============================================================
   GS Gaming — チームデータ（拡張用）
   この配列を編集するだけでチームページが更新されます。
   ============================================================= */
const SITE_DATA = {
  team: {
    name: "GS Gaming",
    tagline: "Rise as One.",
    description:
      "GS Gaming は、勝利への情熱と挑戦を掲げる e-sports チームです。" +
      "個の力をチームの力へ。ここから世界を目指します。",
    founded: "2025",
    region: "Japan",
  },

  /* 画像は assets/img/members/ に置き image に相対パスを指定。無ければ頭文字表示 */
  members: [
    { name: "Maika",  kana: "マイカ", role: "Player", accent: "#c9a24b", image: "../assets/img/members/maika.webp",  socials: { x: "#", twitch: "#", youtube: "#" } },
    { name: "R1yon",  kana: "リョン", role: "Player", accent: "#c9a24b", image: "../assets/img/members/r1yon.webp",  socials: { x: "#", twitch: "#", youtube: "#" } },
    { name: "tarawo", kana: "タラヲ", role: "Player", accent: "#c9a24b", image: "../assets/img/members/tarawo.webp", socials: { x: "#", twitch: "#", youtube: "#" } },
  ],

  news: [
    { date: "2025-01-01", tag: "Team", title: "GS Gaming 始動", body: "e-sports チーム「GS Gaming」を立ち上げました。今後の活動にご期待ください。" },
  ],

  schedule: [
    // 例: { date: "2025-09-01", time: "20:00", title: "スクリム", opponent: "vs TBD", status: "upcoming" },
  ],

  socials: [
    { label: "X (Twitter)", url: "#", icon: "x" },
    { label: "YouTube", url: "#", icon: "youtube" },
    { label: "Twitch", url: "#", icon: "twitch" },
    { label: "Discord", url: "#", icon: "discord" },
  ],

  contact: {
    email: "contact@genestate.co.jp",
    note: "スポンサーシップ・協業のご相談はお気軽にご連絡ください。",
  },
};
window.SITE_DATA = SITE_DATA;
