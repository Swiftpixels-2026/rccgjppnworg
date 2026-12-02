import { ArrowUpRight, CalendarDays, Globe, Heart, HeartHandshake, Music, Sunrise } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const eventFlyers = [
  { id: "event-1", date: "2026-12-05", displayDate: "5 December 2026", day: "05", month: "DECEMBER", year: "2026", title: "Love Day", theme: "love", icon: Heart },
  { id: "event-2", date: "2026-12-12", displayDate: "12 December 2026", day: "12", month: "DECEMBER", year: "2026", title: "African Day", theme: "african", icon: Globe },
  { id: "event-3", date: "2026-12-20", displayDate: "20 December 2026", day: "20", month: "DECEMBER", year: "2026", title: "Christmas Carol Service", theme: "carol", icon: Music },
  { id: "event-4", date: "2026-12-31", displayDate: "31 December 2026", day: "31", month: "DECEMBER", year: "2026", title: "End-of-Year Thanksgiving Service", theme: "thanksgiving", icon: HeartHandshake },
  { id: "event-5", date: "2027-01-01", displayDate: "1 January 2027", day: "01", month: "JANUARY", year: "2027", title: "Command the Year", theme: "command", icon: Sunrise },
] as const;

export type ChurchEvent = (typeof eventFlyers)[number];

export function EventPoster({ event }: { event: ChurchEvent }) {
  const EventIcon = event.icon;

  return (
    <span className={`event-flyer__poster event-flyer__poster--${event.theme}`}>
      <span className="event-flyer__topline">
        <span className="event-flyer__brand">RCCG · JESUS PEOPLE PARISH</span>
        <span className="event-flyer__edition">{event.year}</span>
      </span>
      <span className="event-flyer__center">
        <span className="event-flyer__mark"><EventIcon aria-hidden="true" /></span>
        <span className="event-flyer__kicker">EVENT FLYER</span>
        <span className="event-flyer__title">{event.title}</span>
      </span>
      <span className="event-flyer__footer">
        <time className="event-flyer__date" dateTime={event.date}>
          <span className="event-flyer__day">{event.day}</span>
          <span className="event-flyer__month">{event.month}</span>
          <span className="event-flyer__year">{event.year}</span>
        </time>
        <span className="event-flyer__details">Time and venue to be confirmed</span>
      </span>
    </span>
  );
}

export function EventFlyerCard({ event }: { event: ChurchEvent }) {
  return (
    <article className="event-flyer-item">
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
  );
}