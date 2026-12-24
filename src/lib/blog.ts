import { getNotionClient, getNotionDatabaseId } from "./notion";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  date: string;
  tags: string[];
};

type NotionRichTextItem = {
  plain_text?: string;
};

type NotionPageResult = {
  id: string;
  properties?: {
    Title?: { title?: NotionRichTextItem[] };
    Slug?: { rich_text?: NotionRichTextItem[] };
    Date?: { date?: { start?: string } | null };
    Tags?: { multi_select?: Array<{ name?: string }> };
  };
};

function extractPlainText(items?: NotionRichTextItem[]): string {
  if (!Array.isArray(items)) return "";
  return items.map((item) => item.plain_text ?? "").join("");
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const notion = getNotionClient();
  const databaseId = getNotionDatabaseId();

  if (!notion || !databaseId) {
    console.warn(
      "[blog] Skipping Notion query: NOTION_API_KEY or NOTION_DATABASE_ID is not configured."
    );
    return [];
  }

  try {
    const res = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: "Published",
        checkbox: { equals: true },
      },
      sorts: [{ property: "Date", direction: "descending" }],
    });

    return (res.results as NotionPageResult[])
      .map((post) => {
        const title = extractPlainText(post.properties?.Title?.title).trim();
        const slug = extractPlainText(post.properties?.Slug?.rich_text)
          .trim()
          .toLowerCase();
        const date = post.properties?.Date?.date?.start ?? "";
        const tags = Array.isArray(post.properties?.Tags?.multi_select)
          ? post.properties.Tags.multi_select
              .map((tag) => tag.name)
              .filter((name): name is string => Boolean(name))
          : [];

        return {
          id: post.id,
          title,
          slug,
          date,
          tags,
        };
      })
      .filter((post) => Boolean(post.id && post.slug));
  } catch (error) {
    console.error("[blog] Failed to fetch published posts from Notion:", error);
    return [];
  }
}
