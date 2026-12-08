import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

const BRAND_TITLE = "KOUKYO.";
const FOOT_LABEL = "独立博客";
const STATIC_TEXT = `${BRAND_TITLE}by · / ${FOOT_LABEL}`;

function formatDate(date) {
  if (!date) return "";
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(d);
  const year = parts.find(p => p.type === "year")?.value;
  const month = parts.find(p => p.type === "month")?.value;
  const day = parts.find(p => p.type === "day")?.value;
  return year && month && day ? `${year}.${month}.${day}` : "";
}

function getTitleFontSize(title) {
  let visualLen = 0;
  for (const ch of title) {
    visualLen += ch.charCodeAt(0) <= 0x7f ? 0.55 : 1;
  }
  if (visualLen <= 16) return 68;
  if (visualLen <= 28) return 60;
  if (visualLen <= 40) return 52;
  return 46;
}

function penguinMark(size = 34) {
  return {
    type: "svg",
    props: {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 512 512",
      children: [
        {
          type: "g",
          props: {
            transform: "translate(36, 40) scale(0.9)",
            children: [
              {
                type: "path",
                props: {
                  d: "M256,0 L320,80 L280,180 L350,220 L280,480 L180,480 L120,380 L150,220 L100,100 L180,50 Z",
                  fill: "#2C3E50",
                },
              },
              {
                type: "path",
                props: {
                  d: "M280,180 L350,220 L280,480 L240,480 L200,380 L220,250 Z",
                  fill: "#ECF0F1",
                },
              },
              {
                type: "path",
                props: {
                  d: "M320,80 L390,110 L350,150 L320,80 Z",
                  fill: "#B59410",
                },
              },
              {
                type: "path",
                props: {
                  d: "M260,80 L280,95 L265,110 Z",
                  fill: "#ECF0F1",
                },
              },
            ],
          },
        },
      ],
    },
  };
}

export default async post => {
  const title = post.data.title ?? "";
  const author = post.data.author ?? SITE.author;
  const hostname = new URL(SITE.website).hostname;
  const dateText = formatDate(post.data.pubDatetime);
  const rawTags = Array.isArray(post.data.tags) ? post.data.tags : [];
  const visibleTags = rawTags
    .filter(tag => tag && tag.toLowerCase() !== "others")
    .slice(0, 3);
  const tagsText = visibleTags.join(" / ");
  const titleFontSize = getTitleFontSize(title);

  return satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 32,
          backgroundColor: "#f6f2e9",
          color: "#1f2937",
          fontFamily: "Noto Serif SC",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1.5px solid #d8d0c0",
                padding: "44px 60px 42px",
              },
              children: [
                // 顶部刊头：企鹅 + 品牌名 + 日期
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingBottom: 24,
                      borderBottom: "1px solid #e2dacb",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 14,
                          },
                          children: [
                            penguinMark(34),
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontFamily: "Noto Sans SC",
                                  fontSize: 24,
                                  fontWeight: 700,
                                  letterSpacing: "4px",
                                  color: "#253347",
                                },
                                children: BRAND_TITLE,
                              },
                            },
                          ],
                        },
                      },
                      dateText && {
                        type: "span",
                        props: {
                          style: {
                            fontFamily: "JetBrains Mono",
                            fontSize: 20,
                            fontWeight: 400,
                            color: "#7c7467",
                            letterSpacing: "1px",
                          },
                          children: dateText,
                        },
                      },
                    ].filter(Boolean),
                  },
                },
                // 中间主体：标签栏 + 衬线主标题
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 24,
                      paddingTop: 12,
                      paddingBottom: 12,
                    },
                    children: [
                      tagsText && {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            fontFamily: "Noto Sans SC",
                            fontSize: 21,
                            fontWeight: 500,
                            color: "#9e7d22",
                            letterSpacing: "2px",
                          },
                          children: [
                            {
                              type: "div",
                              props: {
                                style: {
                                  width: 28,
                                  height: 2,
                                  backgroundColor: "#b59410",
                                },
                              },
                            },
                            {
                              type: "span",
                              props: {
                                children: tagsText,
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            fontFamily: "Noto Serif SC",
                            fontSize: titleFontSize,
                            fontWeight: 700,
                            lineHeight: 1.34,
                            color: "#1c2430",
                          },
                          children: title,
                        },
                      },
                    ].filter(Boolean),
                  },
                },
                // 底部页脚：作者 + 域名
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 21,
                      color: "#6b6458",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          },
                          children: [
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontFamily: "JetBrains Mono",
                                  fontWeight: 400,
                                },
                                children: `by ${author}`,
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontFamily: "Noto Sans SC",
                                  fontWeight: 500,
                                  color: "#a09788",
                                },
                                children: "·",
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontFamily: "Noto Sans SC",
                                  fontWeight: 500,
                                },
                                children: FOOT_LABEL,
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: "span",
                        props: {
                          style: {
                            fontFamily: "JetBrains Mono",
                            fontWeight: 500,
                            color: "#253347",
                          },
                          children: hostname,
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(
        title + tagsText + dateText + author + hostname + STATIC_TEXT
      ),
    }
  );
};
