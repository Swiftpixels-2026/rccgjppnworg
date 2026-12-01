import { ArrowUpRight, CalendarDays, Globe, Heart, HeartHandshake, Music, Sunrise } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { churchPageHead } from "@/lib/church-page-head";

export const eventPlaceholders = [
  { id: "event-1", date: "2026-12-05", displayDate: "5 December 2026", title: "Love Day", theme: "love", icon: Heart },
  { id: "event-2", date: "2026-12-12", displayDate: "12 December 2026", title: "African Day", theme: "african", icon: Globe },
  { id: "event-3", date: "2026-12-20", displayDate: "20 December 2026", title: "Christmas Carol Service", theme: "carol", icon: Music },
  { id: "event-4", date: "2026-12-31", displayDate: "31 December 2026", title: "End-of-Year Thanksgiving Service", theme: "thanksgiving", icon: HeartHandshake },
  { id: "event-5", date: "2027-01-01", displayDate: "1 January 2027", title: "Command the Year", theme: "command", icon: Sunrise },
] as const;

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
          {eventPlaceholders.map((event) => (
            <article className="event-flyer-item" key={event.id}>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    className="event-flyer-trigger"
                    aria-label={`Open ${event.title} flyer`}
                  >
                    <EventPoster event={event} />
                    <span className="event-flyer__prompt">View flyer <ArrowUpRight aria-hidden="true" /></span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="event-flyer-dialog">
                  <DialogTitle className="sr-only">{event.title} flyer</DialogTitle>
                  <DialogDescription className="sr-only">
                    Event flyer for {event.title} on {event.displayDate}. Time, venue, and programme details are to be confirmed.
                  </DialogDescription>
                  <EventPoster event={event} />
                  <p className="event-flyer-dialog__note">Time, venue, and programme details are to be confirmed.</p>
                </DialogContent>
              </Dialog>
            </article>
          ))}
        </div>
      </section>
    </ChurchPage>
  );
}

function EventPoster({ event }: { event: (typeof eventPlaceholders)[number] }) {
  const EventIcon = event.icon;

  return (
    <span className={`event-flyer__poster event-flyer__poster--${event.theme}`}>
      <span className="event-flyer__brand">RCCG · JESUS PEOPLE PARISH</span>
      <span className="event-flyer__mark"><EventIcon aria-hidden="true" /></span>
      <span className="event-flyer__title">{event.title}</span>
      <span className="event-flyer__date">
        <CalendarDays aria-hidden="true" />
        <time dateTime={event.date}>{event.displayDate}</time>
      </span>
      <span className="event-flyer__details">Time and venue to be confirmed</span>
    </span>
  );
}