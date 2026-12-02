import { ArrowUpRight, UserRound } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";
import churchFellowship from "@/assets/church-fellowship.jpg";

export const leadershipPhotoPlaceholders = [
  { id: "leader-1", number: "01" },
  { id: "leader-2", number: "02" },
  { id: "leader-3", number: "03" },
  { id: "leader-4", number: "04" },
  { id: "leader-5", number: "05" },
] as const;

export const Route = createFileRoute("/about")({
  head: () => churchPageHead({
    title: "About our church",
    description: "Get to know RCCG Jesus People Parish, a church family in North Wool, London.",
    path: "/about",
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <ChurchPage
      eyebrow="WHO WE ARE"
      title="Faith for life. Hope for all."
      intro="Jesus People Parish is a church family in North Wool, London, making space for people to know God, find community, and serve their neighbours."
    >
      <section className="interior-section interior-section--split" aria-labelledby="about-parish-title">
        <div className="interior-section__copy">
          <p className="eyebrow eyebrow--green">A HOME FOR EVERY SEASON</p>
          <h2 id="about-parish-title">There is room for you here.</h2>
          <p className="section-lead">
            We are a community discovering the hope of Christ, growing in faith, and learning to care for one another and our neighbours.
          </p>
          <p>
            Our shared values are faith at the centre, people belonging together, and love put into action.
          </p>
          <Link className="inline-link interior-link" to="/beliefs">
            Read our beliefs <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <figure className="interior-image">
          <img src={churchFellowship} alt="Church members greeting one another and sharing time together" loading="lazy" decoding="async" />
          <figcaption>One church. Many stories.</figcaption>
        </figure>
      </section>
      <section className="interior-section" aria-labelledby="about-values-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">LIFE TOGETHER</p>
          <h2 id="about-values-title">Growing together.</h2>
        </div>
        <div className="interior-grid interior-grid--three">
          <article className="interior-value">
            <span className="interior-value__number">01</span>
            <h3>Faith at the centre</h3>
          </article>
          <article className="interior-value">
            <span className="interior-value__number">02</span>
            <h3>People belong together</h3>
          </article>
          <article className="interior-value">
            <span className="interior-value__number">03</span>
            <h3>Love in action</h3>
          </article>
        </div>
        <p className="interior-note">
          Church history, mission, and leadership information will be added when confirmed by the church.
        </p>
      </section>
      <section className="interior-section" aria-labelledby="leadership-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">OUR CHURCH</p>
          <h2 id="leadership-title">Church leadership.</h2>
          <p className="section-lead">Official leadership portraits will be added when the church provides its photographs.</p>
        </div>
        <div className="leadership-grid">
          {leadershipPhotoPlaceholders.map((leader) => (
            <article className="leadership-placeholder" key={leader.id} aria-label={`Leadership portrait ${leader.number} placeholder`}>
              <div className="leadership-placeholder__image" aria-hidden="true">
                <UserRound />
              </div>
              <span className="leadership-placeholder__number">PORTRAIT {leader.number}</span>
              <p>Official photo to be added</p>
            </article>
          ))}
        </div>
      </section>
    </ChurchPage>
  );
}