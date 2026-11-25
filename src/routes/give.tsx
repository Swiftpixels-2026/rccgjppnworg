import { HandHeart } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/give")({
  head: () => churchPageHead({
    title: "Giving",
    description: "Official giving information for RCCG Jesus People Parish will be published after secure channels are confirmed.",
    path: "/give",
  }),
  component: GivePage,
});

function GivePage() {
  return (
    <ChurchPage
      eyebrow="GENEROSITY IN COMMUNITY"
      title="Be part of the impact."
      intro="Giving information will be added once the church’s official, secure payment channels are confirmed."
    >
      <section className="interior-status" aria-labelledby="giving-status-title">
        <HandHeart aria-hidden="true" />
        <div>
          <p className="eyebrow eyebrow--green">OFFICIAL GIVING DETAILS</p>
          <h2 id="giving-status-title">Information to follow</h2>
          <p>No donations are collected on this page. Official giving instructions will be published after the church confirms its secure channels.</p>
        </div>
      </section>
    </ChurchPage>
  );
}