export const metadata = {
  title: 'Blog | Mystic Journeys',
};

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-8 mx-auto text-center max-w-2xl">
        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-foreground">Spiritual Blog</h1>
        <p className="text-muted-foreground text-lg mb-12">
          Insights, celestial updates, and guidance for your journey.
        </p>
        <div className="py-20 rounded-2xl border border-border/50 bg-card">
          <h2 className="text-2xl font-heading font-semibold mb-2">Coming Soon</h2>
          <p className="text-muted-foreground">Our practitioners are channeling new content. Check back soon.</p>
        </div>
      </div>
    </div>
  );
}
