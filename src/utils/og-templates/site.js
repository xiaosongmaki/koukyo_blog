import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

const BRAND_TITLE = "KOUKYO.";
const ISSUE_LABEL = "PERSONAL BLOG";
const KICKER_LABEL = "独立博客";
const STATIC_TEXT = `${BRAND_TITLE}${ISSUE_LABEL}${KICKER_LABEL}by `;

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

export default async () => {
  const hostname = new URL(SITE.website).hostname;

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
                // 顶部刊头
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
                      {
                        type: "span",
                        props: {
                          style: {
                            fontFamily: "JetBrains Mono",
                            fontSize: 18,
                            fontWeight: 400,
                            color: "#7c7467",
                            letterSpacing: "2px",
                          },
                          children: ISSUE_LABEL,
                        },
                      },
                    ],
                  },
                },
                // 中间主体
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
                      {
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
                                children: KICKER_LABEL,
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
                            fontSize: 84,
                            fontWeight: 700,
                            lineHeight: 1.15,
                            letterSpacing: "-1px",
                            color: "#1c2430",
                          },
                          children: SITE.title,
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            fontFamily: "Noto Sans SC",
                            fontSize: 28,
                            fontWeight: 500,
                            lineHeight: 1.55,
                            color: "#575249",
                          },
                          children: SITE.desc,
                        },
                      },
                    ],
                  },
                },
                // 底部页脚
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontFamily: "JetBrains Mono",
                      fontSize: 21,
                      color: "#6b6458",
                    },
                    children: [
                      {
                        type: "span",
                        props: {
                          style: { fontWeight: 400 },
                          children: `by ${SITE.author}`,
                        },
                      },
                      {
                        type: "span",
                        props: {
                          style: {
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
        SITE.title + SITE.desc + SITE.author + hostname + STATIC_TEXT
      ),
    }
  );
};
