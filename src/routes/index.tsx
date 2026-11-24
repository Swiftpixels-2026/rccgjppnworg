import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  CalendarDays,
  Clock3,
  HandHeart,
  MapPin,
  Menu,
  Music2,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import churchLogo from "@/assets/church-logo.png.asset.json";
import communityCare from "@/assets/community-care.jpg";
import churchFellowship from "@/assets/church-fellowship.jpg";
import worshipGathering from "@/assets/worship-gathering.jpg";

const navigation = [
  { label: "Our church", href: "#about" },
  { label: "Ministries", href: "#ministries" },
  { label: "Events", href: "#events" },
  { label: "Sermons", href: "#sermons" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RCCG Jesus People Parish | A Place to Belong" },
      {
        name: "description",
        content:
          "Discover RCCG Jesus People Parish in North Wool, London. A place to belong, grow in faith, and share God's love together.",
      },
      { property: "og:title", content: "RCCG Jesus People Parish | A Place to Belong" },
      {
        property: "og:description",
        content:
          "Discover faith, experience God's love and grow together in Christ at Jesus People Parish, North Wool, London.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="church-site">
      <SiteHeader />

      <main>
        <section className="home-hero" aria-labelledby="hero-title">
          <img
            className="home-hero__image"
            src={worshipGathering}
            alt="A diverse congregation gathered in joyful worship"
            fetchPriority="high"
          />
          <div className="home-hero__shade" />
          <div className="home-hero__content page-width">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" /> RCCG · JESUS PEOPLE PARISH · NORTH WOOL
            </p>
            <h1 id="hero-title">A Place to Belong.<br />A Family of Faith.</h1>
            <p className="home-hero__lead">
              Discover faith, experience God’s love and grow together in Christ.
            </p>
            <div className="hero-actions">
              <Button asChild className="site-button site-button--hero">
                <a href="#visit">
                  Plan your visit <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <a className="hero-text-link" href="#about">
                Discover our church <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <a className="hero-scroll" href="#welcome" aria-label="Scroll to welcome">
            <span>SCROLL TO DISCOVER</span>
            <span className="hero-scroll__rule" />
          </a>
          <div className="hero-index" aria-hidden="true">
            <span>01</span><span className="hero-index__rule" /><span>WELCOME</span>
          </div>
        </section>

        <section className="welcome-section page-width" id="welcome" aria-labelledby="welcome-title">
          <div className="welcome-copy">
            <p className="eyebrow eyebrow--green">A HOME FOR EVERY SEASON</p>
            <h2 id="welcome-title">Welcome<br /><span>home.</span></h2>
            <p className="section-lead">
              There is room for you here. We are a community discovering the hope of Christ,
              growing in faith, and learning to care for one another and our neighbours.
            </p>
            <a className="inline-link" href="#about">
              Get to know us <ArrowUpRight aria-hidden="true" />
            </a>
            <div className="welcome-note">
              <span className="welcome-note__mark" aria-hidden="true">✳</span>
              <span>Faith that brings us together.<br />Love that reaches beyond us.</span>
            </div>
          </div>
          <div className="welcome-image-wrap">
            <img
              className="welcome-image"
              src={churchFellowship}
              alt="Church members greeting one another and sharing time together"
              loading="lazy"
              decoding="async"
            />
            <div className="welcome-image-label">
              <span className="welcome-image-label__dot" />
              <span>ONE CHURCH. MANY STORIES.</span>
            </div>
            <span className="image-corner image-corner--welcome" aria-hidden="true" />
          </div>
        </section>

        <section className="service-band" aria-labelledby="service-title">
          <div className="page-width service-layout">
            <div className="service-intro">
              <p className="eyebrow eyebrow--green">COME AS YOU ARE</p>
              <h2 id="service-title">Join us<br />this week.</h2>
              <p>We would be glad to welcome you. Confirmed service details will be shared here soon.</p>
            </div>
            <div className="service-card">
              <div className="service-card__top">
                <div className="service-card__icon"><CalendarDays aria-hidden="true" /></div>
                <span className="service-card__tag">VISIT INFORMATION</span>
              </div>
              <h3>Church service</h3>
              <div className="service-card__details">
                <p><Clock3 aria-hidden="true" /><span><strong>Day &amp; time</strong><span>To be confirmed</span></span></p>
                <p><MapPin aria-hidden="true" /><span><strong>Location</strong><span>North Wool, London<br />Full address to be confirmed</span></span></p>
              </div>
              <a className="inline-link" href="#visit">
                Plan your visit <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="about-section page-width" id="about" aria-labelledby="about-title">
          <div className="about-photo-wrap">
            <img
              className="about-photo"
              src={communityCare}
              alt="Volunteers serving food together at a community gathering"
              loading="lazy"
              decoding="async"
            />
            <div className="about-photo-caption">
              <HandHeart aria-hidden="true" />
              <span>Growing in faith.<br />Serving with love.</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow eyebrow--green">WHO WE ARE</p>
            <h2 id="about-title">Faith for life.<br /><span>Hope for all.</span></h2>
            <p className="section-lead">
              Jesus People Parish is a church family in North Wool, London. Our heart is to make
              space for people to know God, find meaningful community, and serve the place we call home.
            </p>
            <div className="about-values" id="beliefs">
              <div><span className="about-values__number">01</span><span>Faith<br />at the centre</span></div>
              <div><span className="about-values__number">02</span><span>People<br />belong together</span></div>
              <div><span className="about-values__number">03</span><span>Love<br />in action</span></div>
            </div>
            <p className="beliefs-note">
              Our official statement of faith will be shared here once confirmed by church leadership.
            </p>
          </div>
        </section>

        <section className="ministries-section" id="ministries" aria-labelledby="ministries-title">
          <div className="page-width">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow eyebrow--green">LIFE TOGETHER</p>
                <h2 id="ministries-title">Find your place.</h2>
              </div>
              <p className="section-heading-row__aside">
                Every generation. Every story. One community growing together.
              </p>
            </div>
            <div className="ministry-grid">
              <MinistryCard
                image={churchFellowship}
                imageAlt="Friends and families connecting at church"
                icon={<UsersRound aria-hidden="true" />}
                number="01"
                title="Families & community"
                note="Ministry details are being prepared."
              />
              <MinistryCard
                image={worshipGathering}
                imageAlt="People worshipping together"
                icon={<Music2 aria-hidden="true" />}
                number="02"
                title="Worship & praise"
                note="Ministry details are being prepared."
              />
              <MinistryCard
                image={communityCare}
                imageAlt="Church volunteers caring for their community"
                icon={<HandHeart aria-hidden="true" />}
                number="03"
                title="Serving our neighbours"
                note="Ministry details are being prepared."
              />
            </div>
            <p className="section-footnote">More about each ministry will be added as church teams confirm their information.</p>
          </div>
        </section>

        <section className="whats-on-section page-width" id="events" aria-labelledby="events-title">
          <div className="section-heading-row section-heading-row--events">
            <div>
              <p className="eyebrow eyebrow--green">GATHER WITH US</p>
              <h2 id="events-title">What’s happening.</h2>
            </div>
            <p className="section-heading-row__aside">
              We look forward to sharing the moments that bring our community together.
            </p>
          </div>
          <div className="editorial-feature">
            <div className="editorial-feature__image-wrap">
              <img src={churchFellowship} alt="A family sharing a warm moment after church" loading="lazy" decoding="async" />
              <span className="editorial-feature__image-count">COMMUNITY · 01</span>
            </div>
            <div className="editorial-feature__copy">
              <p className="eyebrow eyebrow--red">EVENTS &amp; GATHERINGS</p>
              <h3>Good things<br />are coming.</h3>
              <p>Upcoming events and gathering details will appear here once dates are confirmed.</p>
              <span className="availability-note"><span /> No public events listed yet</span>
            </div>
          </div>
        </section>

        <section className="sermons-section" id="sermons" aria-labelledby="sermons-title">
          <div className="page-width sermons-layout">
            <div className="sermons-copy">
              <p className="eyebrow eyebrow--light">WORDS TO CARRY WITH YOU</p>
              <h2 id="sermons-title">Be inspired.<br /><span>Grow in faith.</span></h2>
              <p>Messages from Jesus People Parish will be shared here when the church’s official recordings are ready.</p>
              <span className="sermon-status"><BookOpenText aria-hidden="true" /> SERMON LIBRARY COMING SOON</span>
            </div>
            <div className="sermons-image-wrap">
              <img src={worshipGathering} alt="Congregation gathered for worship" loading="lazy" decoding="async" />
              <div className="sermons-image-stamp" aria-hidden="true">WORD<br />&amp;<br />WORSHIP</div>
            </div>
          </div>
        </section>

        <section className="community-section page-width" aria-labelledby="community-title">
          <div className="community-image-wrap">
            <img src={communityCare} alt="Neighbours and volunteers sharing a community meal" loading="lazy" decoding="async" />
          </div>
          <div className="community-copy">
            <p className="eyebrow eyebrow--green">A FAITH THAT SHOWS UP</p>
            <h2 id="community-title">Love looks like<br /><span>being there.</span></h2>
            <p className="section-lead">
              We believe the care we share matters—in our church, with our families, and across the wider community.
            </p>
            <div className="community-signoff"><span className="community-signoff__star">✳</span><span>Growing together<br />in North Wool</span></div>
          </div>
        </section>

        <section className="giving-section page-width" id="giving" aria-labelledby="giving-title">
          <div className="giving-panel">
            <div className="giving-panel__emblem" aria-hidden="true"><HandHeart /></div>
            <div className="giving-panel__copy">
              <p className="eyebrow eyebrow--light">GENEROSITY IN COMMUNITY</p>
              <h2 id="giving-title">Be part of<br />the impact.</h2>
              <p>Giving information will be added once the church’s official, secure payment channels are confirmed.</p>
            </div>
            <div className="giving-panel__status">
              <span className="giving-panel__status-mark">✳</span>
              <span>Official giving<br />details to follow</span>
            </div>
          </div>
        </section>

        <section className="visit-section" id="visit" aria-labelledby="visit-title">
          <div className="page-width visit-content">
            <p className="eyebrow eyebrow--light">YOUR NEXT CHAPTER CAN START HERE</p>
            <h2 id="visit-title">There is a place<br />for you here.</h2>
            <p>We would love to welcome you and your family.</p>
            <div className="visit-details">
              <span><MapPin aria-hidden="true" /> North Wool, London</span>
              <span><Clock3 aria-hidden="true" /> Service times to be confirmed</span>
            </div>
            <p className="visit-address-note">We’ll share the full venue address and visitor information as soon as they’re confirmed.</p>
          </div>
          <div className="visit-index" aria-hidden="true">01 / COME AS YOU ARE</div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="page-width site-header__inner">
        <a className="brand-lockup" href="#top" aria-label="Jesus People Parish home">
          <img src={churchLogo.url} alt="The Redeemed Christian Church of God logo" />
          <span className="brand-lockup__text">
            <span>RCCG · NORTH WOOL, LONDON</span>
            <strong>JESUS PEOPLE PARISH</strong>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a className="nav-link" href={item.href} key={item.href}>{item.label}</a>)}
          <a className="nav-give" href="#giving">Give</a>
          <Button asChild className="site-button site-button--nav">
            <a href="#visit">Plan your visit <ArrowRight aria-hidden="true" /></a>
          </Button>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button className="mobile-nav-trigger" variant="outline" size="icon" aria-label="Open navigation">
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="site-drawer">
            <SheetHeader className="site-drawer__header">
              <SheetTitle>Jesus People Parish</SheetTitle>
              <SheetDescription>RCCG · North Wool, London</SheetDescription>
            </SheetHeader>
            <nav className="drawer-nav" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <SheetClose asChild key={item.href}>
                  <a href={item.href}>{item.label}<ArrowUpRight aria-hidden="true" /></a>
                </SheetClose>
              ))}
              <SheetClose asChild><a href="#giving">Give<ArrowUpRight aria-hidden="true" /></a></SheetClose>
              <SheetClose asChild><a href="#visit">Plan your visit<ArrowUpRight aria-hidden="true" /></a></SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function MinistryCard({
  image,
  imageAlt,
  icon,
  number,
  title,
  note,
}: {
  image: string;
  imageAlt: string;
  icon: ReactNode;
  number: string;
  title: string;
  note: string;
}) {
  return (
    <article className="ministry-card">
      <div className="ministry-card__image-wrap">
        <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        <span className="ministry-card__number">{number}</span>
      </div>
      <div className="ministry-card__body">
        <span className="ministry-card__icon">{icon}</span>
        <h3>{title}</h3>
        <p>{note}</p>
      </div>
    </article>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <a className="brand-lockup brand-lockup--footer" href="#top" aria-label="Jesus People Parish home">
            <img src={churchLogo.url} alt="The Redeemed Christian Church of God logo" />
            <span className="brand-lockup__text">
              <span>RCCG · NORTH WOOL, LONDON</span>
              <strong>JESUS PEOPLE PARISH</strong>
            </span>
          </a>
          <p>A place to belong.<br />A family of faith.</p>
        </div>
        <div className="footer-column">
          <span className="footer-heading">EXPLORE</span>
          <a href="#about">Our church</a>
          <a href="#ministries">Ministries</a>
          <a href="#events">Events</a>
          <a href="#sermons">Sermons</a>
        </div>
        <div className="footer-column">
          <span className="footer-heading">COME VISIT</span>
          <span>North Wool, London</span>
          <span className="footer-muted">Full address and service times<br />to be confirmed</span>
          <a href="#visit" className="footer-visit-link">Plan your visit <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} RCCG Jesus People Parish</span>
        <span>North Wool, London</span>
        <span>Faith · Family · Community</span>
      </div>
    </footer>
  );
}
