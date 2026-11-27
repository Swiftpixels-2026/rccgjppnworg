import { BookOpenText } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const sermonPlaceholders = [
  { id: "sermon-1", number: "01" },
  { id: "sermon-2", number: "02" },
  { id: "sermon-3", number: "03" },
  { id: "sermon-4", number: "04" },
  { id: "sermon-5", number: "05" },
] as const;

export const Route = createFileRoute("/sermons")({
  head: () => churchPageHead({
    title: "Sermons",
    description: "Browse five sermon placeholders from RCCG Jesus People Parish; titles, speakers, Scripture references, and recordings await confirmation.",
    path: "/sermons",
  }),
  component: SermonsPage,
});

function SermonsPage() {
  return (
    <ChurchPage
      eyebrow="WORDS TO CARRY WITH YOU"
      title="Be inspired. Grow in faith."
      intro="Five placeholder entries are ready for future messages. Official titles, speakers, Scripture references, and recordings have not yet been confirmed."
    >
      <section className="interior-section" aria-labelledby="sermons-list-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">SERMON LIBRARY</p>
          <h2 id="sermons-list-title">Messages to come</h2>
          <p className="section-lead">Each entry is a placeholder until church-approved message details and recordings are available.</p>
        </div>
        <div className="interior-grid interior-grid--three">
          {sermonPlaceholders.map((sermon) => (
            <article className="interior-value" key={sermon.id}>
              <span className="interior-value__number">MESSAGE {sermon.number}</span>
              <h3>Sermon details to be confirmed</h3>
              <p className="placeholder-card__note">Title, speaker, Scripture reference, and recording to be confirmed.</p>
            </article>
          ))}
        </div>
      </section>
    </ChurchPage>
  );
}