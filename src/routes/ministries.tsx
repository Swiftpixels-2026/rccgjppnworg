import { HandHeart, Music2, UsersRound } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";
import communityCare from "@/assets/community-care.jpg";
import churchFellowship from "@/assets/church-fellowship.jpg";
import worshipGathering from "@/assets/worship-gathering.jpg";

export const Route = createFileRoute("/ministries")({
  head: () => churchPageHead({
    title: "Ministries",
    description: "Explore community, worship, and service at RCCG Jesus People Parish. Ministry details are being confirmed.",
    path: "/ministries",
  }),
  component: MinistriesPage,
});

const ministries = [
  {
    title: "Families & community",
    label: "BELONG",
    description: "A welcoming community for people and families to connect and grow together.",
    image: churchFellowship,
    imageAlt: "Friends and families connecting at church",
    icon: UsersRound,
  },
  {
    title: "Worship & praise",
    label: "WORSHIP",
    description: "Gathering in worship as a church family. Details are being prepared.",
    image: worshipGathering,
    imageAlt: "People worshipping together",
    icon: Music2,
  },
  {
    title: "Serving our neighbours",
    label: "SERVE",
    description: "Growing in faith and caring for the wider community with love.",
    image: communityCare,
    imageAlt: "Church volunteers caring for their community",
    icon: HandHeart,
  },
];

function MinistriesPage() {
  return (
    <ChurchPage
      eyebrow="LIFE TOGETHER"
      title="Find your place."
      intro="Every generation and every story has a place in a community growing together. Ministry schedules and participation details will be shared as teams confirm them."
    >
      <section className="interior-section" aria-labelledby="ministries-list-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">CONNECT · WORSHIP · SERVE</p>
          <h2 id="ministries-list-title">Ways to grow together.</h2>
        </div>
        <div className="interior-grid interior-grid--three">
          {ministries.map(({ title, label, description, image, imageAlt, icon: Icon }) => (
            <article className="interior-feature-card" key={title}>
              <div className="interior-feature-card__image">
                <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
              </div>
              <div className="interior-feature-card__body">
                <div className="interior-feature-card__meta">
                  <Icon aria-hidden="true" />
                  <span className="eyebrow eyebrow--green">{label}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="interior-note">Ministry details are being prepared.</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </ChurchPage>
  );
}