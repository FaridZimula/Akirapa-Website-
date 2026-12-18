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

export interface GoogleRatingResult {
  rating: number | null;
  userRatingCount: number | null;
  configured: boolean;
  reviews: GoogleReview[];
}

export function fetchGoogleBusinessRating(
  env: Record<string, string | undefined>
): Promise<GoogleRatingResult>;
