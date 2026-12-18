const DEFAULT_PLACE_ID = "ChIJqe08fw6f44kR3_ZPBkMwF7g";
const BUSINESS_QUERY = "Akirapa Home Care Inc. 281 Cambridge Street Burlington MA 01803";
const BUSINESS_COORDS = { latitude: 42.50289, longitude: -71.19694 };

const NEGATIVE_REVIEW_PATTERN =
  /\b(terrible|horrible|awful|worst|pathetic|disgusting|unacceptable|disappoint(?:ed|ing|ment)|rude|unprofessional|negligent|careless|incompetent|dishonest|scam|fraud|rip\s*off|waste of (?:time|money)|never again|stay away|do not (?:use|recommend|trust|hire)|don'?t (?:use|recommend|trust|hire)|would not recommend|wouldn'?t recommend|not recommend(?:ed)?|bad experience|poor (?:service|care|communication|management)|lack of care|no show|didn'?t show up|showed up late|always late|unreliable|overcharged|not happy|not satisfied|not good|never called back|stopped showing|mistreated|neglected|ignored our)\b/i;

/**
 * Filter Google Business Profile reviews so only genuine high-star (4-5★) positive reviews are shown.
 * Excludes low-star reviews (even if text sounds positive) and negative-sentiment reviews.
 * @param {Array<Record<string, any>> | undefined} rawReviews
 */
export function filterPositiveGoogleReviews(rawReviews) {
  if (!Array.isArray(rawReviews)) return [];

  const normalized = [];

  for (const item of rawReviews) {
    const rating = typeof item?.rating === "number" ? item.rating : 0;
    if (rating < 4) continue;

    const rawText =
      typeof item?.text === "string"
        ? item.text
        : typeof item?.text?.text === "string"
          ? item.text.text
          : typeof item?.originalText?.text === "string"
            ? item.originalText.text
            : "";

    const text = rawText.trim().replace(/\s+/g, " ");
    if (text.length < 8) continue;
    if (NEGATIVE_REVIEW_PATTERN.test(text)) continue;

    const authorName =
      item?.authorAttribution?.displayName?.trim() ||
      item?.author_name?.trim() ||
      "Verified Client";

    const authorPhotoUrl =
      item?.authorAttribution?.photoUri || item?.profile_photo_url || null;
    const authorProfileUrl =
      item?.authorAttribution?.uri || item?.author_url || null;

    const relativeTime =
      item?.relativePublishTimeDescription ||
      item?.relative_time_description ||
      "Verified Google Review";

    const publishTime =
      typeof item?.publishTime === "string"
        ? item.publishTime
        : typeof item?.time === "number"
          ? new Date(item.time * 1000).toISOString()
          : null;

    const id =
      item?.name ||
      `${authorName}-${publishTime || text.slice(0, 24)}`;

    normalized.push({
      id,
      authorName,
      authorPhotoUrl,
      authorProfileUrl,
      rating,
      text,
      relativeTime,
      publishTime,
      reviewUrl: item?.googleMapsUri || authorProfileUrl || null,
    });
  }

  return normalized.sort((a, b) => {
    const timeA = a.publishTime ? Date.parse(a.publishTime) : 0;
    const timeB = b.publishTime ? Date.parse(b.publishTime) : 0;
    return timeB - timeA;
  });
}

/**
 * @param {string} apiKey
 * @param {string} [placeId]
 */
async function fetchFromPlacesNew(apiKey, placeId) {
  if (placeId) {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
      }
    );
    if (!res.ok) {
      console.error("Places API (New) details error:", res.status, await res.text());
      return { ok: false, rating: null, userRatingCount: null, reviews: [] };
    }
    const data = await res.json();
    return {
      ok: true,
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      reviews: filterPositiveGoogleReviews(data.reviews),
    };
  }

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.id,places.rating,places.userRatingCount,places.reviews",
    },
    body: JSON.stringify({
      textQuery: BUSINESS_QUERY,
      maxResultCount: 1,
      locationBias: {
        circle: {
          center: BUSINESS_COORDS,
          radius: 5000,
        },
      },
    }),
  });

  if (!res.ok) {
    console.error("Places API (New) searchText error:", res.status, await res.text());
    return { ok: false, rating: null, userRatingCount: null, reviews: [] };
  }

  const data = await res.json();
  const place = data.places?.[0];
  if (!place) {
    return { ok: false, rating: null, userRatingCount: null, reviews: [] };
  }

  return {
    ok: true,
    rating: typeof place.rating === "number" ? place.rating : null,
    userRatingCount: typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    reviews: filterPositiveGoogleReviews(place.reviews),
  };
}

/**
 * @param {string} apiKey
 * @param {string} [placeId]
 */
async function fetchFromPlacesLegacy(apiKey, placeId) {
  if (placeId) {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
      placeId
    )}&fields=rating,user_ratings_total,reviews&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, rating: null, userRatingCount: null, reviews: [] };
    }
    const data = await res.json();
    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      return { ok: false, rating: null, userRatingCount: null, reviews: [] };
    }
    return {
      ok: true,
      rating: typeof data.result?.rating === "number" ? data.result.rating : null,
      userRatingCount:
        typeof data.result?.user_ratings_total === "number"
          ? data.result.user_ratings_total
          : null,
      reviews: filterPositiveGoogleReviews(data.result?.reviews),
    };
  }

  const url = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(
    BUSINESS_QUERY
  )}&inputtype=textquery&fields=place_id,rating,user_ratings_total&locationbias=circle:5000@${
    BUSINESS_COORDS.latitude
  },${BUSINESS_COORDS.longitude}&key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url);
  if (!res.ok) {
    return { ok: false, rating: null, userRatingCount: null, reviews: [] };
  }
  const data = await res.json();
  if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
    return { ok: false, rating: null, userRatingCount: null, reviews: [] };
  }
  const candidate = data.candidates?.[0];
  return {
    ok: true,
    rating: typeof candidate?.rating === "number" ? candidate.rating : null,
    userRatingCount:
      typeof candidate?.user_ratings_total === "number" ? candidate.user_ratings_total : null,
    reviews: [],
  };
}

/**
 * @param {Record<string, string | undefined>} env
 * @returns {Promise<{ rating: number | null; userRatingCount: number | null; configured: boolean; reviews: Array<any> }>}
 */
export async function fetchGoogleBusinessRating(env) {
  const apiKey = env.GOOGLE_PLACES_API_KEY || env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return { rating: null, userRatingCount: null, configured: false, reviews: [] };
  }

  const placeId = env.GOOGLE_PLACE_ID?.trim() || DEFAULT_PLACE_ID;

  try {
    const modern = await fetchFromPlacesNew(apiKey, placeId);
    if (modern.ok) {
      return {
        rating: modern.rating,
        userRatingCount: modern.userRatingCount,
        configured: true,
        reviews: modern.reviews,
      };
    }

    const legacy = await fetchFromPlacesLegacy(apiKey, placeId);
    if (legacy.ok) {
      return {
        rating: legacy.rating,
        userRatingCount: legacy.userRatingCount,
        configured: true,
        reviews: legacy.reviews,
      };
    }

    console.error("Google Places lookup failed for both Places API (New) and Legacy API");
    return { rating: null, userRatingCount: null, configured: true, reviews: [] };
  } catch (error) {
    console.error("Error fetching Google Business Profile rating:", error);
    return { rating: null, userRatingCount: null, configured: true, reviews: [] };
  }
}
