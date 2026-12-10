import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";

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

const navigation = [
  { label: "Our church", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Ministries", to: "/ministries" },
  { label: "Events", to: "/events" },
  { label: "Sermons", to: "/sermons" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="page-width site-header__inner">
        <Link className="brand-lockup" to="/" aria-label="Jesus People Parish home">
          <img src={churchLogo.url} alt="The Redeemed Christian Church of God logo" />
          <span className="brand-lockup__text">
            <span>RCCG · NORTH WOOL, LONDON</span>
            <strong>JESUS PEOPLE PARISH</strong>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              className="nav-link"
              activeProps={{ className: "nav-link nav-link--active" }}
              to={item.to}
              key={item.to}
            >
              {item.label}
            </Link>
          ))}
          <Link className="nav-give" to="/give">Give</Link>
          <Button asChild className="site-button site-button--nav">
            <Link to="/visit">Plan your visit <ArrowRight aria-hidden="true" /></Link>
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
                <SheetClose asChild key={item.to}>
                  <Link to={item.to}>{item.label}<ArrowUpRight aria-hidden="true" /></Link>
                </SheetClose>
              ))}
              <SheetClose asChild><Link to="/give">Give<ArrowUpRight aria-hidden="true" /></Link></SheetClose>
              <SheetClose asChild><Link to="/visit">Plan your visit<ArrowUpRight aria-hidden="true" /></Link></SheetClose>
              <SheetClose asChild><Link to="/contact">Contact<ArrowUpRight aria-hidden="true" /></Link></SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <Link className="brand-lockup brand-lockup--footer" to="/" aria-label="Jesus People Parish home">
            <img src={churchLogo.url} alt="The Redeemed Christian Church of God logo" />
            <span className="brand-lockup__text">
              <span>RCCG · NORTH WOOL, LONDON</span>
              <strong>JESUS PEOPLE PARISH</strong>
            </span>
          </Link>
          <p>A place to belong.<br />A family of faith.</p>
        </div>
        <div className="footer-column">
          <span className="footer-heading">EXPLORE</span>
          <Link to="/about">Our church</Link>
          <Link to="/beliefs">Our beliefs</Link>
          <Link to="/ministries">Ministries</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/events">Events</Link>
          <Link to="/sermons">Sermons</Link>
        </div>
        <div className="footer-column">
          <span className="footer-heading">COME VISIT</span>
          <span>North Wool, London</span>
          <span className="footer-muted">Full address and service times<br />to be confirmed</span>
          <Link to="/visit" className="footer-visit-link">Plan your visit <ArrowUpRight aria-hidden="true" /></Link>
          <Link to="/give">Giving information</Link>
          <Link to="/contact">Contact</Link>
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

export function ChurchPage({
  eyebrow,
  title,
  intro,
  heroImage,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage?: { src: string; alt: string };
  children: ReactNode;
}) {
  return (
    <div className="church-site">
      <SiteHeader />
      <main>
        <section
          className={heroImage ? "interior-hero interior-hero--image" : "interior-hero"}
          aria-labelledby="interior-page-title"
        >
          {heroImage ? (
            <img className="interior-hero__image" src={heroImage.src} alt={heroImage.alt} />
          ) : null}
          <div className="page-width interior-hero__content">
            <p className="eyebrow eyebrow--light">{eyebrow}</p>
            <h1 id="interior-page-title">{title}</h1>
            <p className="interior-hero__lead">{intro}</p>
          </div>
        </section>
        <div className="page-width interior-page__content">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}