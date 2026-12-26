export const revalidate = 3600;

interface Bookmark {
  id: number;
  createdAt: string;
  link: { url: string; title: string };
}

// Curius's own (undocumented) tRPC endpoint. The older /api/users/:id/searchLinks
// still answers 200, but with an empty list for every user.
const input = { userId: "4636", limit: 100, page: 0, filter: "all" };
const CURIUS_URL = `https://curius.app/trpc/bookmark.listByHandle?input=${encodeURIComponent(JSON.stringify(input))}`;

export async function GET() {
  const res = await fetch(CURIUS_URL);
  if (!res.ok) {
    return new Response(null, { status: res.status });
  }
  const { result } = await res.json();
  const links = result.data.bookmarks.map((b: Bookmark) => ({
    id: b.id,
    title: b.link.title,
    link: b.link.url,
    createdDate: b.createdAt,
  }));
  return Response.json({ links });
}
