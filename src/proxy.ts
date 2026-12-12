import { NextResponse, type NextRequest } from "next/server";

/**
 * Markdown content negotiation.
 *  - `/about.md`, `/programmes/kannada-tuition.md`, `/index.md` -> Markdown
 *  - any page requested with `Accept: text/markdown`            -> Markdown
 * Both are rewritten to the /md route handler; the URL does not change.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.endsWith(".md")) {
    const page = pathname.slice(0, -3).replace(/\/index$/, "") || "/";
    return rewriteToMarkdown(request, page);
  }

  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("text/markdown")) {
    return rewriteToMarkdown(request, pathname);
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

function rewriteToMarkdown(request: NextRequest, page: string) {
  const target = request.nextUrl.clone();
  target.pathname = `/md${page === "/" ? "" : page}`;
  return NextResponse.rewrite(target);
}

export const config = {
  // Pages and *.md only: skip Next internals, the /md handler itself, and files.
  matcher: ["/((?!_next/|md(?:/|$)|images/|.*\\.(?!md$)[a-zA-Z0-9]+$).*)"],
};
