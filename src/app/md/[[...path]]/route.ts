import { markdownForPath } from "@/lib/markdown";

/** Markdown equivalent of a page. Reached through src/proxy.ts. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path } = await params;
  const page = `/${(path ?? []).join("/")}`;
  const body = markdownForPath(page);

  if (!body) {
    return new Response("# Not found\n\nSee /llms.txt for the list of pages.\n", {
      status: 404,
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
    },
  });
}
