/* =============================================================
   GS Gaming — サイトデータ（作業指示書準拠 / 拡張用）
   -------------------------------------------------------------
   ・選手プロフィール / NEWS / スポンサー情報は個別に更新可能
   ・未取得の情報・未承認のスポンサー・仮日付・未設定リンクは
     表示されない設計（空なら自動で非表示）
   ============================================================= */

const SITE_DATA = {
  team: {
    name: "GS Gaming",
    operator: "株式会社ジーンステイト",
    founded: "2025",   // 公開前に正式な設立日を確認
    region: "JAPAN",
  },

  /* ---- MEMBERS ----
     name / kana / image は現行を維持。
     以下の任意項目は値が入っているものだけ表示されます：
       game(競技タイトル) / role(役割) / playstyle / message(本人メッセージ)
       achievements[](実績) / socials{x,youtube,twitch,discord}
     未取得の情報は空のままにしてください（非表示になります）。 */
  members: [
    { name: "Maika",  kana: "マイカ", image: "../assets/img/members/maika.webp",
      game: "", role: "", playstyle: "", message: "", achievements: [], socials: {} },
    { name: "R1yon",  kana: "リョン", image: "../assets/img/members/r1yon.webp",
      game: "", role: "", playstyle: "", message: "", achievements: [], socials: {} },
    { name: "tarawo", kana: "タラヲ", image: "../assets/img/members/tarawo.webp",
      game: "", role: "", playstyle: "", message: "", achievements: [], socials: {} },
  ],

  /* ---- NEWS ----
     確定した情報のみを追加（新しいものを先頭に）。
     仮日付（例: 2025-01-01）や未確認の内容は掲載しないでください。
     category: TEAM / INFORMATION / PARTNER / EVENT / RESULT / ACTIVITY
     例) { date:"2026-04-01", category:"TEAM", title:"〇〇のお知らせ", body:"..." } */
  news: [],

  /* ---- SPONSORS ----
     承認済み(public:true)かつロゴ受領済みの企業のみ表示。
     空の場合はヒーロー直下のロゴ欄・一覧ともに自動で非表示。
     例) { name:"企業名", logo:"../assets/img/sponsors/xxx.png", url:"https://...", public:true } */
  sponsors: [],

  /* ---- SNS ----
     確定したSNSのみ追加（未設定は掲載しない）。
     icon: x / youtube / twitch / discord
     例) { label:"X", url:"https://x.com/...", icon:"x" } */
  socials: [],

  contact: {
    // 公開前に運用可否を確認
    email: "contact@genestate.co.jp",
  },
};
window.SITE_DATA = SITE_DATA;
