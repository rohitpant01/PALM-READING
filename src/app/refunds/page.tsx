export const metadata = {
  title: 'Refund Policy | Mystic Journeys',
};

export default function RefundsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">Refund Policy</h1>
        <div className="prose prose-lg prose-invert text-muted-foreground">
          <p>Due to the energetic and time-intensive nature of spiritual readings, all sales are final.</p>
          <p>If you miss your appointment, you may reschedule up to 24 hours in advance. Missed appointments without notice are not eligible for a refund.</p>
        </div>
      </div>
    </div>
  );
}
