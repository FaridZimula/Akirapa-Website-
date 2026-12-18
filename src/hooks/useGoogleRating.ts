import { useQuery } from "@tanstack/react-query";

interface GoogleRatingResponse {
  rating: number | null;
  userRatingCount: number | null;
  configured: boolean;
}

async function fetchGoogleRating(): Promise<number | null> {
  const response = await fetch("/api/google-rating", {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    return null;
  }
  const data = (await response.json()) as GoogleRatingResponse;
  return typeof data.rating === "number" ? data.rating : null;
}

export function useGoogleRating(): number | null {
  const { data } = useQuery({
    queryKey: ["google-business-rating"],
    queryFn: fetchGoogleRating,
    staleTime: 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return typeof data === "number" ? data : null;
}
