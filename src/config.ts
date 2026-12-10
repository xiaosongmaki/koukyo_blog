export const SITE = {
  website: "https://koukyo.site/",
  author: "koukyo",
  profile: "https://koukyo.site/",
  desc: "毕业即创业，探索财务自由与人生自主权的个人博客。",
  title: "koukyo.",
  ogImage: "og.png",
  lightAndDarkMode: true,
  postPerIndex: 2,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "https://github.com/xiaosongmaki/koukyo_blog/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "zh-CN",
  timezone: "Asia/Shanghai",
} as const;

export const TIP_URL = "https://afdian.com/a/koukyo";

// Twikoo backend: Vercel project `koukyo-comments` (see README「评论」).
export const COMMENTS_ENV_ID = "https://comments.koukyo.site";
