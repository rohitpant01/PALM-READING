import { getReviews } from "@/app/actions/reviews";
import ReviewsSection from "@/components/ReviewsSection";
import { SceneWrapper } from "@/components/3d/SceneWrapper";
import { CelestialPortal3D } from "@/components/3d/CelestialPortal3D";

export const metadata = {
  title: "Client Reviews | Mystic Journeys",
  description: "Read about the experiences of our clients and share your own journey.",
};

export const revalidate = 60;

export default async function ReviewsPage() {
  const initialReviews = await getReviews();

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF8] text-[#3A332C] selection:bg-[#C7A66A] selection:text-white overflow-hidden">
      
      {/* 1. HERO - REVIEWS */}
      <section className="relative pt-32 pb-16 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-[#C7A66A] text-sm tracking-[0.3em] uppercase">Testimonials</span>
          <h1 className="font-serif text-5xl md:text-6xl font-light text-[#292724]">
            Stories of <span className="italic text-[#8A7961]">Clarity</span>
          </h1>
          <p className="text-[#5C5144] text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Read what others have experienced on their spiritual journeys, or share your own thoughts after a reading.
          </p>
        </div>
      </section>

      {/* 2. REVIEWS SECTION */}
      <div className="-mt-16">
        <ReviewsSection initialReviews={initialReviews} />
      </div>

    </div>
  );
}
