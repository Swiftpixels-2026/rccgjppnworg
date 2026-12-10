import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Link2, MoreVertical, Play, Search } from "lucide-react";

import { ChurchPage } from "@/components/church-site";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import churchFellowship from "@/assets/church-fellowship.jpg";
import communityCare from "@/assets/community-care.jpg";
import worshipGathering from "@/assets/worship-gathering.jpg";
import { churchPageHead } from "@/lib/church-page-head";

// Sample messages from the approved page design. Recordings are not yet available,
// so each card shows "Coming soon" instead of a duration. Replace with real sermons later.
export const sermons = [
  { id: "commanding-the-year-ahead", title: "Commanding the Year Ahead", speaker: "Pastor", date: "2027-01-05", topics: ["Prayer", "Leadership"], series: "Command the Year", image: worshipGathering, focus: "center 30%" },
  { id: "walking-in-gods-promises", title: "Walking in God’s Promises", speaker: "Pastor", date: "2026-12-28", topics: ["Faith"], series: "Faith for Today", image: churchFellowship, focus: "center 40%" },
  { id: "a-heart-of-thanksgiving", title: "A Heart of Thanksgiving", speaker: "Assistant Pastor", date: "2026-12-21", topics: ["Worship", "Prayer"], series: "End-of-Year Thanksgiving", image: communityCare, focus: "center 35%" },
  { id: "the-power-of-gods-word", title: "The Power of God’s Word", speaker: "Guest Minister", date: "2026-12-14", topics: ["Bible Study", "Faith"], series: "The Christian Life", image: churchFellowship, focus: "left 30%" },
  { id: "faith-that-overcomes", title: "Faith That Overcomes", speaker: "Pastor", date: "2026-12-07", topics: ["Faith"], series: "Overcoming Challenges", image: worshipGathering, focus: "right 40%" },
  { id: "growing-in-grace", title: "Growing in Grace", speaker: "Assistant Pastor", date: "2026-11-30", topics: ["Relationships", "Bible Study"], series: "The Christian Life", image: communityCare, focus: "left 40%" },
  { id: "light-in-times-of-darkness", title: "Light in Times of Darkness", speaker: "Pastor", date: "2026-11-23", topics: ["Hope", "Faith"], series: "Overcoming Challenges", image: worshipGathering, focus: "left 50%" },
  { id: "the-lordship-of-christ", title: "The Lordship of Christ", speaker: "Guest Minister", date: "2026-11-16", topics: ["Leadership", "Bible Study"], series: "Faith for Today", image: churchFellowship, focus: "right 30%" },
  { id: "a-life-of-worship", title: "A Life of Worship", speaker: "Assistant Pastor", date: "2026-11-09", topics: ["Worship", "Relationships"], series: "The Christian Life", image: communityCare, focus: "right 30%" },
] as const;

type Sermon = (typeof sermons)[number];

const pageSizes = [6, 9, 12] as const;

export const Route = createFileRoute("/sermons")({
  head: () => churchPageHead({
    title: "Sermons",
    description: "Browse the RCCG Jesus People Parish sermon library by topic, series, speaker and year. Recordings are coming soon.",
    path: "/sermons",
  }),
  component: SermonsPage,
});

function countBy(values: readonly string[]) {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

const topicCounts = countBy(sermons.flatMap((sermon) => sermon.topics));
const seriesCounts = countBy(sermons.map((sermon) => sermon.series));
const speakerCounts = countBy(sermons.map((sermon) => sermon.speaker));
const years = [...new Set(sermons.map((sermon) => sermon.date.slice(0, 4)))].sort().reverse();

function SermonsPage() {
  const [query, setQuery] = useState("");
  const [topicSelect, setTopicSelect] = useState("all");
  const [year, setYear] = useState("all");
  const [topics, setTopics] = useState<string[]>([]);
  const [series, setSeries] = useState<string[]>([]);
  const [speakers, setSpeakers] = useState<string[]>([]);
  const [pageSize, setPageSize] = useState<number>(9);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return [...sermons]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((sermon) => {
        const haystack = [sermon.title, sermon.speaker, sermon.series, ...sermon.topics].join(" ").toLowerCase();
        if (needle && !haystack.includes(needle)) return false;
        if (topicSelect !== "all" && !(sermon.topics as readonly string[]).includes(topicSelect)) return false;
        if (year !== "all" && !sermon.date.startsWith(year)) return false;
        if (topics.length && !topics.some((topic) => (sermon.topics as readonly string[]).includes(topic))) return false;
        if (series.length && !series.includes(sermon.series)) return false;
        if (speakers.length && !speakers.includes(sermon.speaker)) return false;
        return true;
      });
  }, [query, topicSelect, year, topics, series, speakers]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const hasFilters = Boolean(query || topicSelect !== "all" || year !== "all" || topics.length || series.length || speakers.length);

  const resetPage = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setQuery("");
    setTopicSelect("all");
    setYear("all");
    setTopics([]);
    setSeries([]);
    setSpeakers([]);
    setPage(1);
  };

  return (
    <ChurchPage
      eyebrow="WORDS TO CARRY WITH YOU"
      title="Be inspired. Grow in faith."
      intro="Explore our collection of life-changing messages. Be encouraged, challenged, and equipped to grow in your walk with Christ."
      heroImage={{ src: worshipGathering, alt: "" }}
    >
      <section className="sermon-library" aria-labelledby="sermons-list-title">
        <div className="sermon-library__header">
          <div>
            <p className="eyebrow eyebrow--green">SERMON LIBRARY</p>
            <h2 id="sermons-list-title">Messages <span>({sermons.length})</span></h2>
          </div>
          <div className="sermon-toolbar">
            <label className="sermon-search">
              <Search aria-hidden="true" />
              <span className="sr-only">Search sermons</span>
              <Input
                type="search"
                value={query}
                onChange={(event) => resetPage(setQuery)(event.target.value)}
                placeholder="Search sermons (title, scripture, topic)…"
              />
            </label>
            <Select value={topicSelect} onValueChange={resetPage(setTopicSelect)}>
              <SelectTrigger className="sermon-select" aria-label="Filter by topic"><SelectValue>{topicSelect === "all" ? "All Topics" : topicSelect}</SelectValue></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                {topicCounts.map(([topic]) => <SelectItem value={topic} key={topic}>{topic}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={year} onValueChange={resetPage(setYear)}>
              <SelectTrigger className="sermon-select" aria-label="Filter by year"><SelectValue>{year === "all" ? "All Years" : year}</SelectValue></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map((value) => <SelectItem value={value} key={value}>{value}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="sermon-layout">
          <aside className="sermon-filters" aria-label="Filter messages">
            <h3>Filter Messages</h3>
            <FilterGroup title="Topics" options={topicCounts} selected={topics} onToggle={(value) => resetPage(setTopics)(toggle(topics, value))} />
            <FilterGroup title="Series" options={seriesCounts} selected={series} onToggle={(value) => resetPage(setSeries)(toggle(series, value))} />
            <FilterGroup title="Speaker" options={speakerCounts} selected={speakers} onToggle={(value) => resetPage(setSpeakers)(toggle(speakers, value))} />
            {hasFilters ? <button type="button" className="sermon-filters__clear" onClick={clearFilters}>Clear all filters</button> : null}
          </aside>

          <div className="sermon-results">
            {visible.length ? (
              <div className="sermon-grid">
                {visible.map((sermon) => <SermonCard sermon={sermon} key={sermon.id} />)}
              </div>
            ) : (
              <div className="sermon-empty">
                <p>No messages match your filters.</p>
                <button type="button" onClick={clearFilters}>Clear all filters</button>
              </div>
            )}

            <div className="sermon-pagination">
              <p aria-live="polite">
                {filtered.length
                  ? `Showing ${start + 1}–${start + visible.length} of ${filtered.length} messages`
                  : "Showing 0 messages"}
              </p>
              <nav className="sermon-pages" aria-label="Sermon pages">
                <button type="button" className="sermon-page sermon-page--arrow" onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page">
                  <ChevronLeft aria-hidden="true" />
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                  <button
                    type="button"
                    className={number === currentPage ? "sermon-page sermon-page--active" : "sermon-page"}
                    aria-current={number === currentPage ? "page" : undefined}
                    onClick={() => setPage(number)}
                    key={number}
                  >
                    {number}
                  </button>
                ))}
                <button type="button" className="sermon-page sermon-page--arrow" onClick={() => setPage(currentPage + 1)} disabled={currentPage === pageCount} aria-label="Next page">
                  <ChevronRight aria-hidden="true" />
                </button>
              </nav>
              <div className="sermon-page-size">
                <span>Show</span>
                <Select value={String(pageSize)} onValueChange={(value) => { setPageSize(Number(value)); setPage(1); }}>
                  <SelectTrigger className="sermon-select sermon-select--small" aria-label="Messages per page"><SelectValue>{pageSize} per page</SelectValue></SelectTrigger>
                  <SelectContent>
                    {pageSizes.map((size) => <SelectItem value={String(size)} key={size}>{size} per page</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ChurchPage>
  );
}

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: [string, number][];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);

  // Keep the sermon list near the top on phones: start filter groups collapsed there.
  useEffect(() => {
    if (window.matchMedia("(max-width: 820px)").matches) setOpen(false);
  }, []);
  const limit = 5;
  const shown = showAll ? options : options.slice(0, limit);
  const id = `filter-${title.toLowerCase()}`;

  return (
    <div className="filter-group">
      <button type="button" className="filter-group__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {title}
        {open ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
      </button>
      {open ? (
        <div id={id} className="filter-group__body">
          {shown.map(([value, count]) => {
            const inputId = `${id}-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            return (
              <label className="filter-option" htmlFor={inputId} key={value}>
                <Checkbox id={inputId} checked={selected.includes(value)} onCheckedChange={() => onToggle(value)} />
                <span>{value} <span className="filter-option__count">({count})</span></span>
              </label>
            );
          })}
          {options.length > limit ? (
            <button type="button" className="filter-group__more" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show less" : "Show more"}
              {showAll ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function SermonCard({ sermon }: { sermon: Sermon }) {
  const copyLink = () => {
    const url = `${window.location.origin}/sermons#${sermon.id}`;
    void navigator.clipboard?.writeText(url);
  };

  return (
    <article className="sermon-card" id={sermon.id}>
      <div className="sermon-card__media">
        <img src={sermon.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: sermon.focus }} />
        <span className="sermon-card__play" aria-hidden="true"><Play /></span>
        <span className="sermon-card__badge">Coming soon</span>
      </div>
      <div className="sermon-card__body">
        <div>
          <h3>{sermon.title}</h3>
          <p className="sermon-card__meta">
            <span>{sermon.speaker}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={sermon.date}>{formatDate(sermon.date)}</time>
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger className="sermon-card__menu" aria-label={`More options for ${sermon.title}`}>
            <MoreVertical aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={copyLink}><Link2 aria-hidden="true" /> Copy link</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </article>
  );
}
