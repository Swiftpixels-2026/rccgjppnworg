import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { EventFlyerCard, eventFlyers } from "@/components/event-flyer";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/events")({
  head: () => churchPageHead({
    title: "Events & gatherings",
    description: "View five RCCG Jesus People Parish event flyers for December 2026 and January 2027. Times, venues, and programme details are to be confirmed.",
    path: "/events",
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <ChurchPage
      eyebrow="GATHER WITH US"
      title="What’s happening."
      intro="Explore five event flyers with the names and dates provided. Times, venues, and programme details are still to be confirmed."
    >
      <section className="interior-section" aria-labelledby="events-list-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">DECEMBER 2026 — JANUARY 2027</p>
          <h2 id="events-list-title">Events & celebrations</h2>
          <p className="section-lead">Open any flyer for a closer view. Times, venues, and programme details are to be confirmed.</p>
        </div>
        <div className="event-flyer-grid">
          {eventFlyers.map((event) => <EventFlyerCard event={event} key={event.id} />)}
        </div>
      </section>
    </ChurchPage>
  );
}