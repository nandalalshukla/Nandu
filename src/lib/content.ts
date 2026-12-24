import { NotionToMarkdown } from "notion-to-md";
import { getNotionClient } from "./notion";

export async function getPostContent(pageId: string): Promise<string> {
  const notion = getNotionClient();
  if (!notion || !pageId) {
    return "";
  }

  try {
    const n2m = new NotionToMarkdown({ notionClient: notion });
    const mdBlocks = await n2m.pageToMarkdown(pageId);
    const md = n2m.toMarkdownString(mdBlocks);
    return md?.parent ?? "";
  } catch (error) {
    console.error(
      `[blog] Failed to fetch post content for page "${pageId}":`,
      error
    );
    return "";
  }
}
