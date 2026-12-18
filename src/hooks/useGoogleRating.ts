import { useQuery } from "@tanstack/react-query";

export interface GoogleReview {
  id: string;
  authorName: string;
  authorPhotoUrl: string | null;
  authorProfileUrl: string | null;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime: string | null;
  reviewUrl: string | null;
}

export interface GoogleBusinessProfileData {
  rating: number | null;
  userRatingCount: number | null;
  configured: boolean;
  reviews: GoogleReview[];
}

const EMPTY_PROFILE: GoogleBusinessProfileData = {
  rating: null,
  userRatingCount: null,
  configured: false,
  reviews: [],
};

async function fetchGoogleBusinessProfile(): Promise<GoogleBusinessProfileData> {
  const response = await fetch("/api/google-rating", {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    return EMPTY_PROFILE;
  }
  const data = (await response.json()) as Partial<GoogleBusinessProfileData>;
  const safeReviews = Array.isArray(data.reviews)
    ? data.reviews.filter(
        (r): r is GoogleReview =>
          Boolean(r) &&
          typeof r.rating === "number" &&
          r.rating >= 4 &&
          typeof r.text === "string" &&
          r.text.trim().length >= 8
      )
    : [];

  return {
    rating: typeof data.rating === "number" ? data.rating : null,
    userRatingCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
    configured: Boolean(data.configured),
    reviews: safeReviews,
  };
}

export function useGoogleBusinessProfile() {
  const { data, isLoading } = useQuery({
    queryKey: ["google-business-profile"],
    queryFn: fetchGoogleBusinessProfile,
    staleTime: 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return {
    rating: data?.rating ?? null,
    userRatingCount: data?.userRatingCount ?? null,
    configured: data?.configured ?? false,
    reviews: data?.reviews ?? [],
    isLoading,
  };
}

export function useGoogleRating(): number | null {
  const { rating } = useGoogleBusinessProfile();
  return rating;
}
