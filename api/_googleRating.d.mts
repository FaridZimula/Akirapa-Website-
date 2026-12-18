export interface GoogleRatingResult {
  rating: number | null;
  userRatingCount: number | null;
  configured: boolean;
}

export function fetchGoogleBusinessRating(
  env: Record<string, string | undefined>
): Promise<GoogleRatingResult>;
