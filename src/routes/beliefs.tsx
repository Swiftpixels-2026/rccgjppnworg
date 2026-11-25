import { BookOpenText } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/beliefs")({
  head: () => churchPageHead({
    title: "Our beliefs",
    description: "The official statement of faith for RCCG Jesus People Parish will be published after church leadership confirms it.",
    path: "/beliefs",
  }),
  component: BeliefsPage,
});

function BeliefsPage() {
  return (
    <ChurchPage
      eyebrow="FAITH AT THE CENTRE"
      title="Our beliefs"
      intro="We want to represent the church’s faith accurately. Its official statement of faith will be shared here when confirmed by church leadership."
    >
      <section className="interior-status" aria-labelledby="beliefs-status-title">
        <BookOpenText aria-hidden="true" />
        <div>
          <p className="eyebrow eyebrow--green">OFFICIAL STATEMENT</p>
          <h2 id="beliefs-status-title">Being prepared for publication</h2>
          <p>
            The church’s approved statement of faith and any supporting references will appear here once they are confirmed.
          </p>
        </div>
      </section>
      <section className="interior-section interior-section--compact" aria-labelledby="beliefs-details-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">TO BE CONFIRMED</p>
          <h2 id="beliefs-details-title">Official church teaching</h2>
        </div>
        <p className="section-lead">
          No doctrinal wording has been added here without the church’s approval.
        </p>
      </section>
    </ChurchPage>
  );
}