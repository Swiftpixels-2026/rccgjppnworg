import { useState } from "react";
import { BookOpenText, Search, X } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/church-site";
import worshipGathering from "@/assets/worship-gathering.jpg";
import { churchPageHead } from "@/lib/church-page-head";

export const sermonPlaceholders = [
  { id: "sermon-1", number: "01" },
  { id: "sermon-2", number: "02" },
  { id: "sermon-3", number: "03" },
  { id: "sermon-4", number: "04" },
  { id: "sermon-5", number: "05" },
] as const;

export function filterSermonPlaceholders(query: string) {
  const searchTerm = query.trim().toLowerCase();
  if (!searchTerm) return sermonPlaceholders;

  return sermonPlaceholders.filter((sermon) =>
    `message ${sermon.number} sermon details to be confirmed title speaker scripture reference recording`
      .toLowerCase()
      .includes(searchTerm),
  );
}

export const Route = createFileRoute("/sermons")({
  head: () => churchPageHead({
    title: "Sermons",
    description: "Browse five sermon placeholders from RCCG Jesus People Parish; titles, speakers, Scripture references, and recordings await confirmation.",
    path: "/sermons",
  }),
  component: SermonsPage,
});

function SermonsPage() {
  const [query, setQuery] = useState("");
  const visibleSermons = filterSermonPlaceholders(query);

  return (
    <div className="church-site">
      <SiteHeader />
      <main className="sermons-page">
        <section className="sermons-page__hero" aria-labelledby="sermons-page-title">
          <div className="sermons-page__hero-inner">
            <div className="sermons-page__hero-copy">
              <p className="eyebrow eyebrow--light">WORDS TO CARRY WITH YOU</p>
              <h1 id="sermons-page-title">Be inspired.<br />Grow in faith.</h1>
              <p className="sermons-page__lead">
                Sermon titles, speakers, Scripture references, and short recordings will be added here once confirmed.
              </p>
            </div>
            <div className="sermons-page__hero-photo">
              <img
                src={worshipGathering}
                alt="Members of a congregation gathered in worship"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="sermons-library page-width" aria-labelledby="sermons-list-title">
          <div className="sermons-library__heading">
            <div>
              <p className="eyebrow eyebrow--green">SERMON LIBRARY</p>
              <h2 id="sermons-list-title">Messages ({visibleSermons.length})</h2>
            </div>
            <label className="sermon-search">
              <span className="sr-only">Search sermon placeholders</span>
              <Search className="sermon-search__icon" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search messages by number..."
                autoComplete="off"
              />
              {query && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="sermon-search__clear"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X aria-hidden="true" />
                </Button>
              )}
            </label>
          </div>

          {visibleSermons.length > 0 ? (
            <div className="sermon-grid" aria-live="polite">
              {visibleSermons.map((sermon) => (
                <article className="sermon-card" key={sermon.id}>
                  <div className="sermon-card__poster" aria-hidden="true">
                    <span className="sermon-card__poster-number">{sermon.number}</span>
                    <BookOpenText className="sermon-card__poster-icon" />
                    <span className="sermon-card__poster-label">RECORDING TO BE ADDED</span>
                  </div>
                  <div className="sermon-card__body">
                    <span className="sermon-card__number">MESSAGE {sermon.number}</span>
                    <h3>Sermon details to be confirmed</h3>
                    <p>Title, speaker, Scripture reference, and recording to be confirmed.</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="sermons-library__empty" role="status">No messages match that search.</p>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}