export const metadata = {
  title: 'Terms of Service | Mystic Journeys',
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">Terms of Service</h1>
        <div className="prose prose-lg prose-invert text-muted-foreground">
          <p>Last updated: August 2026</p>
          <p>By using our services, you agree to our terms and conditions. Our services are for spiritual guidance and entertainment purposes only.</p>
          <p>Full terms of service will be updated here shortly.</p>
        </div>
      </div>
    </div>
  );
}
