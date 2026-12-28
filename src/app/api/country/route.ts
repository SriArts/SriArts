export const dynamic = "force-dynamic";

// Vercel adds the visitor's country to every request. It is empty when running locally.
export function GET(req: Request) {
  const country = req.headers.get("x-vercel-ip-country") ?? "";
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}
