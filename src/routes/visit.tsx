import { Clock3, MapPin } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/visit")({
  head: () => churchPageHead({
    title: "Plan your visit",
    description: "Plan a visit to RCCG Jesus People Parish in North Wool, London. Venue and service details are being confirmed.",
    path: "/visit",
  }),
  component: VisitPage,
});

const visitDetails = [
  { title: "Location", description: "North Wool, London", icon: MapPin },
  { title: "Full address", description: "To be confirmed", icon: MapPin },
  { title: "Service day & time", description: "To be confirmed", icon: Clock3 },
];

function VisitPage() {
  return (
    <ChurchPage
      eyebrow="COME AS YOU ARE"
      title="There is a place for you here."
      intro="We would love to welcome you and your family. Visitor information will be updated as soon as the church confirms the details."
    >
      <section className="interior-section" aria-labelledby="visit-details-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">YOUR FIRST VISIT</p>
          <h2 id="visit-details-title">The details you need.</h2>
        </div>
        <div className="interior-grid interior-grid--three">
          {visitDetails.map(({ title, description, icon: Icon }) => (
            <article className="interior-detail" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="interior-note">
          The full venue address, service times, directions, and family information will be shared once confirmed.
        </p>
      </section>
    </ChurchPage>
  );
}