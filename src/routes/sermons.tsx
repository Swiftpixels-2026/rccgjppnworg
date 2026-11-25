import { BookOpenText } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/sermons")({
  head: () => churchPageHead({
    title: "Sermons",
    description: "Messages from RCCG Jesus People Parish will be shared here when official recordings are ready.",
    path: "/sermons",
  }),
  component: SermonsPage,
});

function SermonsPage() {
  return (
    <ChurchPage
      eyebrow="WORDS TO CARRY WITH YOU"
      title="Be inspired. Grow in faith."
      intro="Official messages from Jesus People Parish will be shared here when the church’s recordings and details are ready."
    >
      <section className="interior-status" aria-labelledby="sermons-status-title">
        <BookOpenText aria-hidden="true" />
        <div>
          <p className="eyebrow eyebrow--green">SERMON LIBRARY</p>
          <h2 id="sermons-status-title">Coming soon</h2>
          <p>No recordings are listed yet. This page will feature messages once official recordings are available.</p>
        </div>
      </section>
    </ChurchPage>
  );
}