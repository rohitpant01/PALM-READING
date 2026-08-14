"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

export type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
};

export async function getReviews(): Promise<Review[]> {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("is_approved", true)
    .order("created_at", { ascending: false })
    .limit(50); // Get latest 50 reviews

  if (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }

  return data as Review[];
}

export async function submitReview(formData: FormData) {
  const name = formData.get("name") as string;
  const rating = parseInt(formData.get("rating") as string, 10);
  const comment = formData.get("comment") as string;

  if (!name || !rating || !comment) {
    return { error: "Please fill in all fields" };
  }

  if (rating < 1 || rating > 5) {
    return { error: "Rating must be between 1 and 5" };
  }

  const { data, error } = await supabase
    .from("reviews")
    .insert([{ name, rating, comment }])
    .select()
    .single();

  if (error) {
    console.error("Error submitting review:", error);
    return { error: "Failed to submit review. Please try again later." };
  }

  // Revalidate the page so the new review appears immediately
  revalidatePath("/");
  
  return { success: true, review: data };
}
