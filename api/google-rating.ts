import { fetchGoogleBusinessRating } from "./_googleRating.mjs";

export async function GET() {
  try {
    const result = await fetchGoogleBusinessRating(process.env);
    const cacheControl = result.configured
      ? "public, s-maxage=30, stale-while-revalidate=120"
      : "no-store";

    return Response.json(result, {
      status: 200,
      headers: {
        "Cache-Control": cacheControl,
      },
    });
  } catch (error) {
    console.error("Unhandled error in /api/google-rating:", error);
    return Response.json(
      { rating: null, userRatingCount: null, configured: false, reviews: [] },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
