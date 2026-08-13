import { Sparkles, Heart, Star } from "lucide-react";

export const metadata = {
  title: "About Us | Mystic Journeys",
  description: "Learn about our mission to provide authentic spiritual guidance and healing.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-8 mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-sm text-primary mb-4">
            <Sparkles className="mr-2 h-4 w-4" />
            <span className="tracking-wide">Our Story</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold">About Mystic Journeys</h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl">
            We are a collective of intuitive readers, astrologers, and energy healers dedicated to illuminating your spiritual path.
          </p>
        </div>

        <div className="prose prose-lg prose-invert mx-auto text-foreground/80 space-y-8">
          <p>
            At Mystic Journeys, we believe that everyone has an inner compass, a soul-deep knowing that sometimes gets clouded by the noise of the modern world. Our mission is to help you clear that noise and reconnect with your true self.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-12 not-prose">
            <div className="bg-card border border-border/50 p-6 rounded-2xl flex flex-col items-center text-center">
              <Heart className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">Authentic Healing</h3>
              <p className="text-muted-foreground">We focus on genuine, transformative experiences rather than generic predictions.</p>
            </div>
            <div className="bg-card border border-border/50 p-6 rounded-2xl flex flex-col items-center text-center">
              <Star className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">Expert Practitioners</h3>
              <p className="text-muted-foreground">Every guide on our platform is carefully vetted for their gifts, experience, and ethics.</p>
            </div>
          </div>

          <h2 className="font-heading text-3xl font-bold mt-12 mb-6">Our Philosophy</h2>
          <p>
            We view spiritual tools like Tarot and Astrology not as deterministic blueprints, but as mirrors reflecting your current energy and potential pathways. You possess free will. Our role is to provide the insights and healing necessary for you to make empowered choices.
          </p>
        </div>
      </div>
    </div>
  );
}
