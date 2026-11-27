import { CalendarDays } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const eventPlaceholders = [
  { id: "event-1", date: "2026-12-05", displayDate: "5 December 2026", title: "Event details to be confirmed" },
  { id: "event-2", date: "2026-12-12", displayDate: "12 December 2026", title: "Event details to be confirmed" },
  { id: "event-3", date: "2026-12-20", displayDate: "20 December 2026", title: "Christmas Carol Service" },
  { id: "event-4", date: "2026-12-31", displayDate: "31 December 2026", title: "End-of-Year Thanksgiving Service" },
  { id: "event-5", date: "2027-01-01", displayDate: "1 January 2027", title: "Event details to be confirmed" },
] as const;

export const Route = createFileRoute("/events")({
  head: () => churchPageHead({
    title: "Events & gatherings",
    description: "See five provisional event listings for RCCG Jesus People Parish between December 2026 and January 2027; dates and details remain unconfirmed.",
    path: "/events",
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <ChurchPage
      eyebrow="GATHER WITH US"
      title="What’s happening."
      intro="Five provisional event listings are shown for the requested date window. Dates, times, venues, and other details still need confirmation."
    >
      <section className="interior-section" aria-labelledby="events-list-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">PROVISIONAL SCHEDULE</p>
          <h2 id="events-list-title">Five event placeholders</h2>
          <p className="section-lead">These listings are not confirmed by the church. Please wait for official details before making plans.</p>
        </div>
        <div className="interior-grid interior-grid--three">
          {eventPlaceholders.map((event) => (
            <article className="interior-value" key={event.id}>
              <span className="interior-value__number">PROVISIONAL LISTING</span>
              <div className="interior-event__date">
                <CalendarDays aria-hidden="true" />
                <time dateTime={event.date}>{event.displayDate}</time>
              </div>
              <h3>{event.title}</h3>
              <p className="placeholder-card__note">Time, venue, programme, and final date are to be confirmed.</p>
            </article>
          ))}
        </div>
      </section>
    </ChurchPage>
  );
}