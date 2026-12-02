import { ArrowUpRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { EventFlyerCard, eventFlyers } from "@/components/event-flyer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import churchFellowship from "@/assets/church-fellowship.jpg";
import communityCare from "@/assets/community-care.jpg";
import worshipGathering from "@/assets/worship-gathering.jpg";
import { churchPageHead } from "@/lib/church-page-head";

export const galleryPhotos = [
  {
    id: "fellowship",
    title: "Church fellowship",
    category: "COMMUNITY",
    alt: "Church members greeting one another and sharing time together",
    src: churchFellowship,
  },
  {
    id: "worship",
    title: "Worship gathering",
    category: "WORSHIP",
    alt: "A church congregation gathered for worship",
    src: worshipGathering,
  },
  {
    id: "community-care",
    title: "Community care",
    category: "COMMUNITY",
    alt: "Church members serving and supporting their community",
    src: communityCare,
  },
] as const;

export const Route = createFileRoute("/gallery")({
  head: () => churchPageHead({
    title: "Church gallery",
    description: "Browse church fellowship, worship, and community photos alongside the event flyers for RCCG Jesus People Parish.",
    path: "/gallery",
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <ChurchPage
      eyebrow="LIFE TOGETHER"
      title="Moments at our church."
      intro="A collection of church fellowship, worship, and community photos, alongside the current event flyers. More church photographs can be added when shared."
    >
      <section className="interior-section" aria-labelledby="gallery-photos-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">PHOTOGRAPHS</p>
          <h2 id="gallery-photos-title">Life in community.</h2>
        </div>
        <div className="gallery-grid">
          {galleryPhotos.map((photo) => <GalleryPhotoCard key={photo.id} photo={photo} />)}
        </div>
      </section>
      <section className="interior-section" aria-labelledby="gallery-events-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">EVENT FLYERS</p>
          <h2 id="gallery-events-title">Gather with us.</h2>
          <p className="section-lead">Open any flyer for a larger view. Event times and venues are still to be confirmed.</p>
        </div>
        <div className="event-flyer-grid">
          {eventFlyers.map((event) => <EventFlyerCard event={event} key={event.id} />)}
        </div>
      </section>
    </ChurchPage>
  );
}

function GalleryPhotoCard({ photo }: { photo: (typeof galleryPhotos)[number] }) {
  return (
    <article className="gallery-photo-card">
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            className="gallery-photo-trigger"
            aria-label={`Open ${photo.title} photo`}
          >
            <span className="gallery-photo__image">
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
            </span>
            <span className="gallery-photo__caption">
              <span className="gallery-photo__caption-copy">
                <span className="gallery-photo__category">{photo.category}</span>
                <strong>{photo.title}</strong>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </span>
          </Button>
        </DialogTrigger>
        <DialogContent className="gallery-photo-dialog">
          <DialogTitle className="sr-only">{photo.title}</DialogTitle>
          <DialogDescription className="sr-only">{photo.alt}</DialogDescription>
          <img className="gallery-photo-dialog__image" src={photo.src} alt={photo.alt} />
          <p className="gallery-photo-dialog__caption">{photo.title}</p>
        </DialogContent>
      </Dialog>
    </article>
  );
}