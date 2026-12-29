type FontConfig = {
  name: string;
  font: string;
  weight: number;
  style: string;
  asciiOnly?: boolean;
};

async function loadGoogleFont(
  font: string,
  text: string,
  weight: number
): Promise<ArrayBuffer> {
  const API = `https://fonts.googleapis.com/css2?family=${font}:wght@${weight}&text=${encodeURIComponent(text)}`;

  const css = await (
    await fetch(API, {
      headers: {
        // 这个老 Safari UA 会让 Google Fonts 返回 truetype 格式
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    })
  ).text();

  const resource = css.match(
    /src: url\((.+?)\) format\('(opentype|truetype)'\)/
  );

  if (!resource) throw new Error(`Failed to download dynamic font: ${font}`);

  const res = await fetch(resource[1]);

  if (!res.ok) {
    throw new Error("Failed to download dynamic font. Status: " + res.status);
  }

  return res.arrayBuffer();
}

function uniqueChars(text: string): string {
  return Array.from(new Set(text)).join("") || " ";
}

function uniqueAsciiChars(text: string): string {
  const ascii = text.replace(/[^\x20-\x7E]/g, "");
  return uniqueChars(ascii || "0");
}

async function loadGoogleFonts(
  text: string
): Promise<
  Array<{ name: string; data: ArrayBuffer; weight: number; style: string }>
> {
  const allText = uniqueChars(text);
  const asciiText = uniqueAsciiChars(text);

  const fontsConfig: FontConfig[] = [
    {
      name: "Noto Serif SC",
      font: "Noto+Serif+SC",
      weight: 700,
      style: "normal",
    },
    {
      name: "Noto Sans SC",
      font: "Noto+Sans+SC",
      weight: 500,
      style: "normal",
    },
    {
      name: "Noto Sans SC",
      font: "Noto+Sans+SC",
      weight: 700,
      style: "normal",
    },
    {
      name: "JetBrains Mono",
      font: "JetBrains+Mono",
      weight: 400,
      style: "normal",
      asciiOnly: true,
    },
    {
      name: "JetBrains Mono",
      font: "JetBrains+Mono",
      weight: 500,
      style: "normal",
      asciiOnly: true,
    },
  ];

  return Promise.all(
    fontsConfig.map(async ({ name, font, weight, style, asciiOnly }) => {
      const data = await loadGoogleFont(
        font,
        asciiOnly ? asciiText : allText,
        weight
      );
      return { name, data, weight, style };
    })
  );
}

export default loadGoogleFonts;
