import { ArrowUpRight } from "lucide-react";

import africanDayFlyer from "@/assets/event-african-day.jpg";
import christmasCarolFlyer from "@/assets/event-christmas-carol.jpg";
import commandTheYearFlyer from "@/assets/event-command-the-year.jpg";
import loveDayFlyer from "@/assets/event-love-day.jpg";
import thanksgivingFlyer from "@/assets/event-thanksgiving.jpg";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const eventFlyers = [
  { id: "event-1", date: "2026-12-05", displayDate: "5 December 2026", day: "05", month: "DECEMBER", year: "2026", title: "Love Day", theme: "love", image: loveDayFlyer },
  { id: "event-2", date: "2026-12-12", displayDate: "12 December 2026", day: "12", month: "DECEMBER", year: "2026", title: "African Day", theme: "african", image: africanDayFlyer },
  { id: "event-3", date: "2026-12-20", displayDate: "20 December 2026", day: "20", month: "DECEMBER", year: "2026", title: "Christmas Carol Service", theme: "carol", image: christmasCarolFlyer },
  { id: "event-4", date: "2026-12-31", displayDate: "31 December 2026", day: "31", month: "DECEMBER", year: "2026", title: "End-of-Year Thanksgiving Service", theme: "thanksgiving", image: thanksgivingFlyer },
  { id: "event-5", date: "2027-01-01", displayDate: "1 January 2027", day: "01", month: "JANUARY", year: "2027", title: "Command the Year", theme: "command", image: commandTheYearFlyer },
] as const;

export type ChurchEvent = (typeof eventFlyers)[number];

export function EventPoster({ event }: { event: ChurchEvent }) {
  return (
    <span className={`event-flyer__poster event-flyer__poster--image event-flyer__poster--${event.theme}`}>
      <img
        className="event-flyer__image"
        src={event.image}
        alt={`${event.title} flyer — ${event.displayDate}. Time and venue to be confirmed.`}
        width={1120}
        height={1400}
        loading="lazy"
        decoding="async"
      />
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