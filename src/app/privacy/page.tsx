export const metadata = {
  title: 'Privacy Policy | Mystic Journeys',
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">Privacy Policy</h1>
        <div className="prose prose-lg prose-invert text-muted-foreground">
          <p>Last updated: August 2026</p>
          <p>We value your privacy and are committed to protecting your personal data. All readings and consultations are strictly confidential.</p>
          <p>More detailed privacy information will be updated here shortly.</p>
        </div>
      </div>
    </div>
  );
}
