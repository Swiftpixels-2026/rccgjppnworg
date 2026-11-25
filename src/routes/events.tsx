import { CalendarDays } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/events")({
  head: () => churchPageHead({
    title: "Events & gatherings",
    description: "Find upcoming gatherings at RCCG Jesus People Parish. Public event details will be shared when dates are confirmed.",
    path: "/events",
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <ChurchPage
      eyebrow="GATHER WITH US"
      title="What’s happening."
      intro="We look forward to sharing the moments that bring our community together. Upcoming gathering details will be added once confirmed."
    >
      <section className="interior-status" aria-labelledby="events-status-title">
        <CalendarDays aria-hidden="true" />
        <div>
          <p className="eyebrow eyebrow--green">EVENTS &amp; GATHERINGS</p>
          <h2 id="events-status-title">No public events listed yet</h2>
          <p>Dates, locations, and event information will appear here when they are confirmed by the church.</p>
        </div>
      </section>
    </ChurchPage>
  );
}