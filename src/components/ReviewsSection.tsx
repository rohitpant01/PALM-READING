"use client";

import { useState, useRef, useOptimistic, useTransition, useEffect } from "react";
import { Star, MessageCircle, Send, CheckCircle2, Quote } from "lucide-react";
import { submitReview, Review } from "@/app/actions/reviews";
import { formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function ReviewsSection({ initialReviews }: { initialReviews: Review[] }) {
  const [isPending, startTransition] = useTransition();
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  // Optimistic UI for immediate feedback
  const [optimisticReviews, addOptimisticReview] = useOptimistic(
    initialReviews,
    (state, newReview: Review) => [newReview, ...state]
  );

  // Auto-pagination every 10 seconds for the right side list
  const reviewsPerPage = 5;
  useEffect(() => {
    if (!optimisticReviews || optimisticReviews.length === 0) return;
    const maxPage = Math.ceil(optimisticReviews.length / reviewsPerPage);
    if (maxPage <= 1) return;
    
    const interval = setInterval(() => {
      setPage((prev) => (prev + 1) % maxPage);
    }, 10000);
    return () => clearInterval(interval);
  }, [optimisticReviews]);

  const visibleReviews = optimisticReviews.slice(page * reviewsPerPage, (page + 1) * reviewsPerPage);

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    const name = formData.get("name") as string;
    const comment = formData.get("comment") as string;
    
    if (!name.trim() || !comment.trim()) {
      setError("Please provide both name and review comment.");
      return;
    }

    const newReview: Review = {
      id: Math.random().toString(), // temporary ID
      name,
      rating,
      comment,
      created_at: new Date().toISOString(),
    };

    startTransition(() => {
      addOptimisticReview(newReview);
    });

    formRef.current?.reset();
    setRating(5);
    setHoverRating(0);
    setPage(0); // Go back to first page to see the new review

    const result = await submitReview(formData);
    if (result.error) {
      setError(result.error);
    }
  };

  return (
    <section className="py-24 px-6 bg-[#FAFAF8] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#C7A968]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#292621]/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 relative z-10">
        
        {/* Left Side: Submit Review */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <span className="text-[#C7A968] text-sm tracking-[0.3em] uppercase flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#C7A968]"></span>
              Real Experiences
            </span>
            <h2 className="font-serif text-5xl text-[#292621] font-light leading-tight">
              Share Your <br/> Journey With Us
            </h2>
            <p className="text-[#5C5144] font-light leading-relaxed text-lg">
              Your feedback is the universe's way of guiding others to clarity. Let us know how your reading felt.
            </p>
          </div>

          <form ref={formRef} action={handleSubmit} className="space-y-6 bg-white/60 backdrop-blur-xl p-10 rounded-[32px] border border-[#E5DFD3]/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#C7A968]/10 to-transparent rounded-bl-full pointer-events-none" />
            
            {error && (
              <div className="p-4 bg-red-50 text-red-600 text-sm rounded-2xl border border-red-100">
                {error}
              </div>
            )}
            
            <div className="space-y-3">
              <label className="text-sm font-medium text-[#8A7342] uppercase tracking-wider">Your Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1.5 focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      className={`w-7 h-7 transition-colors duration-300 ${(hoverRating || rating) >= star ? "fill-[#C7A968] text-[#C7A968]" : "text-[#E5DFD3]"}`}
                    />
                  </button>
                ))}
              </div>
              <input type="hidden" name="rating" value={rating} />
            </div>

            <div className="space-y-3">
              <label htmlFor="name" className="text-sm font-medium text-[#8A7342] uppercase tracking-wider">Your Name</label>
              <input 
                id="name"
                name="name" 
                type="text" 
                required
                className="w-full px-5 py-4 rounded-2xl border border-[#E5DFD3] bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#C7A968]/30 focus:border-[#C7A968] transition-all text-[#292621] placeholder:text-[#A89F91]"
                placeholder="Jane Doe"
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="comment" className="text-sm font-medium text-[#8A7342] uppercase tracking-wider">Your Review</label>
              <textarea 
                id="comment"
                name="comment" 
                required
                rows={4}
                className="w-full px-5 py-4 rounded-2xl border border-[#E5DFD3] bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#C7A968]/30 focus:border-[#C7A968] transition-all resize-none text-[#292621] placeholder:text-[#A89F91]"
                placeholder="How was your reading?"
              />
            </div>

            <button 
              type="submit" 
              disabled={isPending}
              className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#292621] text-[#FFFCF6] rounded-2xl text-sm font-medium tracking-[0.2em] uppercase hover:bg-[#C7A968] hover:shadow-lg hover:shadow-[#C7A968]/20 transition-all duration-500 disabled:opacity-70 mt-4 group"
            >
              <span>{isPending ? "Submitting..." : "Submit Review"}</span>
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </form>
        </div>

        {/* Right Side: Animated Review List */}
        <div className="lg:col-span-7 flex flex-col justify-center relative min-h-[600px]">
          {optimisticReviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-[#A89F91] space-y-4">
              <MessageCircle className="w-12 h-12 opacity-20" />
              <p className="font-light">Be the first to share your experience.</p>
            </div>
          ) : (
            <div className="relative w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={page}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, staggerChildren: 0.1 }}
                  className="space-y-6"
                >
                  {visibleReviews.map((review, i) => (
                    <motion.div 
                      key={review.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      className="p-6 sm:p-8 rounded-[32px] bg-white/70 backdrop-blur-md border border-[#E5DFD3]/60 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(199,169,104,0.1)] hover:border-[#C7A968]/30 transition-all duration-500 group relative overflow-hidden"
                    >
                      <Quote className="absolute top-6 right-8 w-24 h-24 text-[#C7A968]/5 -rotate-12 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110 pointer-events-none" />
                      
                      <div className="relative z-10 flex flex-col gap-4">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex gap-1 bg-[#FAFAF8] px-3 py-1.5 rounded-full border border-[#E5DFD3]">
                            {[...Array(5)].map((_, idx) => (
                              <Star 
                                key={idx} 
                                className={`w-3.5 h-3.5 ${idx < review.rating ? "fill-[#C7A968] text-[#C7A968]" : "text-[#E5DFD3]"}`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <p className="text-[#292621]/90 font-light leading-relaxed text-[15px] sm:text-[16px] italic">
                          "{review.comment}"
                        </p>
                        
                        <div className="flex items-center gap-3 pt-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E5DFD3] to-[#F8F5EE] flex items-center justify-center text-[#8A7342] font-serif font-medium text-lg border border-[#C7A968]/20">
                            {review.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="font-serif text-[#292621] font-medium leading-none">{review.name}</h4>
                            <div className="flex items-center gap-1 mt-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#C7A968]" />
                              <span className="text-xs text-[#8A7342]">Verified Client</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Progress Indicators */}
              {Math.ceil(optimisticReviews.length / reviewsPerPage) > 1 && (
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                  {[...Array(Math.ceil(optimisticReviews.length / reviewsPerPage))].map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPage(idx)}
                      className={`w-1.5 rounded-full transition-all duration-500 ${page === idx ? 'h-8 bg-[#C7A968]' : 'h-3 bg-[#E5DFD3] hover:bg-[#C7A968]/50'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
