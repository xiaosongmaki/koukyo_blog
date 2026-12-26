import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";
import { getSortedNotes, getNotePath, getNoteExcerpt } from "@/utils/notes";
import { SITE } from "@/config";

export async function GET() {
  const posts = await getCollection("blog");
  const sortedPosts = getSortedPosts(posts);
  const notes = (await getSortedNotes()).filter(note => note.data.mainRss);

  const items = [
    ...sortedPosts.map(({ data, id, filePath }) => ({
      link: getPath(id, filePath),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
    ...notes.map(note => ({
      link: getNotePath(note.id),
      title: note.data.rssTitle ?? getNoteExcerpt(note, 30),
      description: getNoteExcerpt(note),
      pubDate: note.data.pubDatetime,
      content: note.rendered?.html,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE.title,
    description: SITE.desc,
    site: SITE.website,
    items,
  });
}
