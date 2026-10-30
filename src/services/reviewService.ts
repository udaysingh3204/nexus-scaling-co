import { supabase } from "@/lib/supabase";

// Columns safe to show publicly. The reviewer's email is admin-only.
const PUBLIC_REVIEW_COLUMNS = "id, name, rating, review_text, created_at";

export interface Review {
  id?: string;
  name: string;
  email?: string;
  rating: number;
  review_text: string;
  created_at?: string;
}

/**
 * Submit a new review - auto-approved
 */
export const submitReview = async (review: Review) => {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .insert([
        {
          name: review.name,
          email: review.email,
          rating: review.rating,
          review_text: review.review_text,
          created_at: new Date().toISOString(),
        },
      ])
      .select("id");

    if (error) throw error;
    return { success: true, reviewId: data?.[0]?.id };
  } catch (err) {
    console.error("Review submission error:", err);
    throw err;
  }
};

/**
 * Get all approved reviews (public) — no reviewer emails
 */
export const getReviews = async (limit: number = 50) => {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select(PUBLIC_REVIEW_COLUMNS)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Failed to fetch reviews:", err);
    return [];
  }
};

/**
 * Get all reviews including reviewer emails (admin only)
 */
export const getReviewsForAdmin = async (limit: number = 100) => {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Failed to fetch reviews:", err);
    return [];
  }
};

/**
 * Get reviews by rating
 */
export const getReviewsByRating = async (rating: number) => {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select(PUBLIC_REVIEW_COLUMNS)
      .eq("rating", rating)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Failed to fetch reviews by rating:", err);
    return [];
  }
};

/**
 * Get review statistics
 */
export const getReviewStats = async () => {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("rating, id");

    if (error) throw error;

    const reviews = data || [];
    const totalReviews = reviews.length;
    const avgRating =
      totalReviews > 0
        ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews) * 10) / 10
        : 0;

    const ratingDistribution = {
      5: reviews.filter((r) => r.rating === 5).length,
      4: reviews.filter((r) => r.rating === 4).length,
      3: reviews.filter((r) => r.rating === 3).length,
      2: reviews.filter((r) => r.rating === 2).length,
      1: reviews.filter((r) => r.rating === 1).length,
    };

    return { totalReviews, avgRating, ratingDistribution };
  } catch (err) {
    console.error("Failed to get review stats:", err);
    return { totalReviews: 0, avgRating: 0, ratingDistribution: {} };
  }
};

/**
 * Delete review (admin only)
 */
export const deleteReview = async (reviewId: string) => {
  try {
    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", reviewId);

    if (error) throw error;
    return { success: true };
  } catch (err) {
    console.error("Failed to delete review:", err);
    throw err;
  }
};
