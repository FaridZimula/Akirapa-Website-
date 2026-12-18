const DEFAULT_PLACE_ID = "ChIJqe08fw6f44kR3_ZPBkMwF7g";
const BUSINESS_QUERY = "Akirapa Home Care Inc. 281 Cambridge Street Burlington MA 01803";
const BUSINESS_COORDS = { latitude: 42.50289, longitude: -71.19694 };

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
          "X-Goog-FieldMask": "rating,userRatingCount",
        },
      }
    );
    if (!res.ok) {
      console.error("Places API (New) details error:", res.status, await res.text());
      return { ok: false, rating: null, userRatingCount: null };
    }
    const data = await res.json();
    return {
      ok: true,
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
    };
  }

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.id,places.rating,places.userRatingCount",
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
    return { ok: false, rating: null, userRatingCount: null };
  }

  const data = await res.json();
  const place = data.places?.[0];
  if (!place) {
    return { ok: false, rating: null, userRatingCount: null };
  }

  return {
    ok: true,
    rating: typeof place.rating === "number" ? place.rating : null,
    userRatingCount: typeof place.userRatingCount === "number" ? place.userRatingCount : null,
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
    )}&fields=rating,user_ratings_total&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    if (!res.ok) {
      console.error("Places API (New) details error:", res.status, await res.text());
      return { ok: false, rating: null, userRatingCount: null };
    }
    const data = await res.json();
    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      return { ok: false, rating: null, userRatingCount: null };
    }
    return {
      ok: true,
      rating: typeof data.result?.rating === "number" ? data.result.rating : null,
      userRatingCount:
        typeof data.result?.user_ratings_total === "number"
          ? data.result.user_ratings_total
          : null,
    };
  }

  const url = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(
    BUSINESS_QUERY
  )}&inputtype=textquery&fields=place_id,rating,user_ratings_total&locationbias=circle:5000@${
    BUSINESS_COORDS.latitude
  },${BUSINESS_COORDS.longitude}&key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error("Places API (New) searchText error:", res.status, await res.text());
    return { ok: false, rating: null, userRatingCount: null };
  }
  const data = await res.json();
  if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
    return { ok: false, rating: null, userRatingCount: null };
  }
  const candidate = data.candidates?.[0];
  return {
    ok: true,
    rating: typeof candidate?.rating === "number" ? candidate.rating : null,
    userRatingCount:
      typeof candidate?.user_ratings_total === "number" ? candidate.user_ratings_total : null,
  };
}

/**
 * @param {Record<string, string | undefined>} env
 * @returns {Promise<{ rating: number | null; userRatingCount: number | null; configured: boolean }>}
 */
export async function fetchGoogleBusinessRating(env) {
  const apiKey = env.GOOGLE_PLACES_API_KEY || env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return { rating: null, userRatingCount: null, configured: false };
  }

  const placeId = env.GOOGLE_PLACE_ID?.trim() || DEFAULT_PLACE_ID;

  try {
    const modern = await fetchFromPlacesNew(apiKey, placeId);
    if (modern.ok) {
      return {
        rating: modern.rating,
        userRatingCount: modern.userRatingCount,
        configured: true,
      };
    }

    const legacy = await fetchFromPlacesLegacy(apiKey, placeId);
    if (legacy.ok) {
      return {
        rating: legacy.rating,
        userRatingCount: legacy.userRatingCount,
        configured: true,
      };
    }

    console.error("Google Places lookup failed for both Places API (New) and Legacy API");
    return { rating: null, userRatingCount: null, configured: true };
  } catch (error) {
    console.error("Error fetching Google Business Profile rating:", error);
    return { rating: null, userRatingCount: null, configured: true };
  }
}
