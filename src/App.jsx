import { useState, useEffect } from "react";
import BookingForm from "./BookingForm";
import {
  STAY,
  FEATURES,
  OCCASIONS,
  PACKAGES,
  EVENT_PACKAGES,
  EVENT_CLEANING,
  CHILDREN,
  ASSISTANCE,
  SERVICES,
  HOUSE_RULES,
  LOCATION_POINTS,
} from "./config";

const inr = (n) => "₹" + n.toLocaleString("en-IN");

// Real photos of Peony by Dhiya (from the property's Google Maps listing).
const IMG = {
  hero: "/hero.jpg", // dusk lantern-lit stone path by the pool
  about: "/farm1.jpg", // lush green garden pathway
  pool: "/farm2.jpg", // pool & landscaped grounds
  gate: "/farm3.jpg", // tiled entrance gateway
};

const uns = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`;

const AMENITIES = [
  { img: uns("1602343168117-bb8ffe3e2e9f"), title: "Swimming Pool", text: "A private pool to cool off and lounge beside." },
  { img: uns("1475483768296-6163e08872a1"), title: "Bonfire", text: "Gather round the fire for warm, starry evenings." },
  { img: uns("1522869635100-9f4c5e86aa37"), title: "Movie Nights", text: "Cosy movie nights together in the living room." },
  { img: "/farm1.jpg", title: "Lush Green Farmhouse", text: "Acres of open, leafy green space to roam." },
  { img: "/pickleball.jpg", title: "Pickleball", text: "A small court beside the pool, all yours." },
  { img: uns("1510925758641-869d353cecc7"), title: "Archery", text: "Take aim and test your steady hand." },
  { img: "/stage.jpg", title: "Stage", text: "An open-air stage by the pool for small gatherings." },
  { img: uns("1585937421612-70a008356fbe"), title: "Food", text: "Hearty, home-style meals prepared on request." },
  { img: uns("1507652313519-d4e9174996dd"), title: "Bath Tub", text: "Soak, relax and unwind at your own pace." },
  { img: uns("1584622650111-993a426fbf0a"), title: "Hot Water", text: "24/7 hot water in every bathroom." },
  { img: uns("1611892440504-42a792e24d32"), title: "Fully Air-conditioned", text: "Cool, comfortable rooms throughout." },
  { img: "/parking.jpg", title: "Parking", text: "Ample private, on-site parking." },
];

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream">
      <Nav />
      <Hero />
      <About />
      <Amenities />
      <PerfectFor />
      <Pricing />
      <Gallery />
      <LocationSection />
      <Booking />
      <GoodToKnow />
      <Footer />
    </div>
  );
}

const NAV_LINKS = [
  { href: "#about", label: "The Villa" },
  { href: "#amenities", label: "Facilities" },
  { href: "#pricing", label: "Packages" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-moss-800/85 shadow-lg backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:py-4">
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5 text-cream">
          <img
            src="/logo.jpg"
            alt="Peony by Dhiya logo"
            className="h-10 w-10 rounded-full ring-2 ring-cream/70 shadow-lg sm:h-11 sm:w-11"
          />
          <span className="leading-tight drop-shadow">
            <span className="block font-serif text-lg font-600 tracking-tight sm:text-xl">{STAY.name}</span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-cream/70">{STAY.brandLine}</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-cream/90 md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-cream">{l.label}</a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="rounded-full bg-cream/95 px-4 py-2 text-sm font-semibold text-moss-700 shadow-lg transition hover:bg-cream sm:px-5"
          >
            Book now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full text-cream transition hover:bg-cream/10 md:hidden"
          >
            <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`overflow-hidden border-t border-cream/10 transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-64" : "max-h-0"
        }`}
      >
        <div className="space-y-1 px-5 pb-4 pt-2">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-medium text-cream/90 transition hover:bg-cream/10"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src={IMG.hero}
        alt="Peony farmhouse with pool surrounded by greenery"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-moss-800/50 via-moss-800/25 to-moss-800/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-cream animate-fade-up">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-cream/80">
          {STAY.location}
        </p>
        <h1 className="font-serif text-4xl font-600 leading-[1.08] sm:text-6xl md:text-7xl">
          Your private villa escape amidst nature.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-cream/90 sm:mt-6 sm:text-lg">
          An exclusive private villa on the outskirts of Bengaluru — crafted for
          getaways, celebrations and intimate events, sleeping up to 20 guests.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#booking"
            className="w-full rounded-full bg-cream px-8 py-4 text-base font-semibold text-moss-700 shadow-xl transition hover:-translate-y-0.5 sm:w-auto"
          >
            Check availability
          </a>
          <a
            href="#pricing"
            className="w-full rounded-full border border-cream/50 px-8 py-4 text-base font-semibold text-cream transition hover:bg-cream/10 sm:w-auto"
          >
            View packages
          </a>
        </div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-cream/70">
        <span className="block animate-bounce text-2xl">↓</span>
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-6 sm:py-24">
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12">
        <div className="md:sticky md:top-24">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
            The Villa
          </p>
          <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-5xl">
            A private villa to book all to yourselves.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-moss-700/90 sm:text-lg">
            Nestled in the serene outskirts of Bengaluru, {STAY.name} by Dhiya is an
            exclusive private villa crafted for memorable getaways, celebrations and
            intimate events. Surrounded by nature, it blends comfort, luxury and privacy
            for families, friends and corporate groups.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            {[
              ["20", "guests"],
              ["12", "beds + 8 extra"],
              ["4", "washrooms"],
            ].map(([big, small]) => (
              <div key={small} className="rounded-2xl bg-moss-50 px-2 py-4 text-center sm:px-4 sm:py-5">
                <div className="font-serif text-2xl font-600 leading-tight text-moss-700 sm:text-3xl">{big}</div>
                <div className="mt-1 text-[11px] text-moss-500 sm:text-xs">{small}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <img
            src={IMG.about}
            alt="Green garden pathway at the Peony villa"
            className="aspect-4/5 w-full rounded-3xl object-cover shadow-2xl shadow-moss-800/20"
          />
          <div className="mt-8 rounded-3xl border border-moss-100 bg-white/60 p-6 sm:p-7">
            <h3 className="font-serif text-lg font-600 text-moss-800">What's inside</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-moss-700/90">
                  <span className="mt-0.5 text-moss-500">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-moss-50 px-4 py-3 text-sm text-moss-600">
              Comfortably sleeps up to <span className="font-semibold">20 guests</span> —
              12 existing beds plus up to 8 extra beds.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PerfectFor() {
  return (
    <section className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
          Perfect for
        </p>
        <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-4xl">
          Every kind of get-together
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5 sm:mt-10 sm:gap-3">
          {OCCASIONS.map((o) => (
            <span
              key={o}
              className="rounded-full border border-moss-200 bg-white/70 px-4 py-2 text-sm font-medium text-moss-700"
            >
              {o}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [tab, setTab] = useState(0);
  const group = PACKAGES[tab];
  return (
    <section id="pricing" className="scroll-mt-20 bg-sand/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
            Stay packages
          </p>
          <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-5xl">
            Pick the package that suits your stay
          </h2>
          <p className="mt-4 text-moss-700/80">
            Per-person pricing for up to 12 guests. Extra guests (with an extra bed, up to 8
            more) are charged at the lower rate shown.
          </p>
        </div>

        {/* Weekday / weekend toggle */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full border border-moss-200 bg-white/70 p-1">
            {PACKAGES.map((p, i) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setTab(i)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition sm:px-6 ${
                  tab === i ? "bg-moss-600 text-cream" : "text-moss-600 hover:bg-moss-50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-moss-500">{group.sub}</p>

        {/* Tier cards */}
        <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-3">
          {group.tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-3xl border bg-cream p-6 sm:p-7 ${
                t.popular ? "border-moss-500 shadow-xl shadow-moss-800/10" : "border-moss-100"
              }`}
            >
              {t.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-moss-600 px-3 py-1 text-xs font-semibold text-cream">
                  Most popular
                </span>
              )}
              <h3 className="font-serif text-2xl font-600 text-moss-800">{t.name}</h3>
              <p className="text-sm font-medium text-moss-500">{t.tag}</p>
              <div className="mt-4">
                <span className="font-serif text-4xl font-600 text-moss-700">{inr(t.price12)}</span>
                <span className="text-sm text-moss-500"> / person</span>
              </div>
              <p className="mt-1 text-sm text-moss-500">
                Extra guests {inr(t.priceExtra)} / person
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-moss-100 pt-5">
                {t.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm text-moss-700/90">
                    <span className="mt-0.5 text-moss-500">✓</span>
                    {inc}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className={`mt-6 rounded-xl px-5 py-3 text-center text-sm font-semibold transition ${
                  t.popular
                    ? "bg-moss-600 text-cream hover:bg-moss-700"
                    : "border border-moss-200 text-moss-700 hover:bg-moss-50"
                }`}
              >
                Book {t.name}
              </a>
            </div>
          ))}
        </div>

        {/* Event packages + children */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-moss-100 bg-cream p-6 sm:p-7">
            <h3 className="font-serif text-xl font-600 text-moss-800">Event packages</h3>
            <p className="mt-1 text-sm text-moss-500">Venue only</p>
            <ul className="mt-4 space-y-3">
              {EVENT_PACKAGES.map((e) => (
                <li key={e.dur} className="flex items-center justify-between border-b border-moss-100 pb-3 text-moss-700">
                  <span>{e.dur}</span>
                  <span className="font-serif text-lg font-600">{inr(e.price)}</span>
                </li>
              ))}
              <li className="flex items-center justify-between text-sm text-moss-500">
                <span>Cleaning charges (all events)</span>
                <span>{inr(EVENT_CLEANING)}</span>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-moss-100 bg-cream p-6 sm:p-7">
            <h3 className="font-serif text-xl font-600 text-moss-800">Children</h3>
            <ul className="mt-4 space-y-3">
              {CHILDREN.map(([age, price]) => (
                <li key={age} className="flex items-center justify-between border-b border-moss-100 pb-3 text-moss-700">
                  <span>{age}</span>
                  <span className="font-medium">{price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-moss-500">
              À la carte menu available, plus food delivery via Swiggy, Zomato & more.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section id="amenities" className="scroll-mt-20 bg-sand/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
            Facilities
          </p>
          <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-5xl">
            Everything you need for a perfect getaway
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {AMENITIES.map((a) => (
            <div
              key={a.title}
              className="group overflow-hidden rounded-2xl border border-moss-100 bg-cream transition hover:-translate-y-1 hover:shadow-xl hover:shadow-moss-800/5 sm:rounded-3xl"
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={a.img}
                  alt={a.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 sm:p-5">
                <h3 className="font-serif text-base font-600 text-moss-800 sm:text-lg">{a.title}</h3>
                <p className="mt-1 text-xs text-moss-700/80 sm:text-sm">{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const shots = [
    { src: IMG.hero, alt: "Lantern-lit stone pathway at dusk", cls: "sm:col-span-2 sm:row-span-2" },
    { src: IMG.pool, alt: "Pool and landscaped grounds", cls: "" },
    { src: IMG.gate, alt: "Tiled entrance gateway", cls: "" },
    { src: IMG.about, alt: "Green garden pathway through the farm", cls: "sm:col-span-2" },
  ];
  return (
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
          Gallery
        </p>
        <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-5xl">
          A peek around the farmhouse
        </h2>
      </div>
      <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4 sm:gap-4">
        {shots.map((s, i) => (
          <div key={i} className={`overflow-hidden rounded-2xl ${s.cls}`}>
            <img
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="booking" className="scroll-mt-20 bg-moss-700 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div className="text-cream lg:sticky lg:top-24">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-200">
            Reserve your stay
          </p>
          <h2 className="font-serif text-3xl font-600 leading-tight sm:text-5xl">
            Tell us your dates. We'll take it from there.
          </h2>
          <p className="mt-5 max-w-md text-base text-cream/80 sm:mt-6 sm:text-lg">
            Fill in the details and hit send — your request opens straight in WhatsApp,
            already written out. We reply personally to confirm availability and answer
            any questions.
          </p>
          <ul className="mt-8 space-y-3 text-cream/90">
            {[
              "Private pool, bonfire & movie nights",
              "Great for weekends, birthdays & get-togethers",
              "We usually reply within a few hours",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-cream/15 text-sm">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="location" className="scroll-mt-20 bg-cream py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
            Location
          </p>
          <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-5xl">
            Close to the city, wrapped in nature
          </h2>
          <p className="mt-5 text-base text-moss-700/90 sm:text-lg">
            Peony by Dhiya sits on the quiet outskirts near Hoskote — an easy drive from
            Whitefield and east Bengaluru.
          </p>
          <ul className="mt-6 space-y-3">
            {LOCATION_POINTS.map(([place, dist]) => (
              <li key={place} className="flex items-center justify-between border-b border-moss-100 pb-3 text-moss-700">
                <span className="flex items-center gap-2"><span className="text-moss-500">📍</span>{place}</span>
                <span className="font-medium text-moss-600">{dist}</span>
              </li>
            ))}
          </ul>
          <a
            href={STAY.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-moss-600 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-moss-700"
          >
            Open in Google Maps →
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-moss-100 shadow-xl shadow-moss-800/5">
          <iframe
            title="Peony by Dhiya location"
            src="https://maps.google.com/maps?q=Peony%20By%20Dhiya%20Hoskote&z=13&output=embed"
            className="h-[320px] w-full sm:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function GoodToKnow() {
  return (
    <section className="bg-sand/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-moss-500">
            Good to know
          </p>
          <h2 className="font-serif text-3xl font-600 leading-tight text-moss-800 sm:text-4xl">
            Everything before you book
          </h2>
        </div>

        <div className="mt-10 rounded-3xl border border-moss-100 bg-cream p-6 sm:p-8">
          <h3 className="font-serif text-xl font-600 text-moss-800">Guest assistance</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {ASSISTANCE.concat(SERVICES).map((a) => (
              <li key={a} className="flex items-start gap-2.5 text-sm text-moss-700/90">
                <span className="mt-0.5 text-moss-500">✓</span>
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-3xl border border-moss-100 bg-cream p-6 sm:p-8">
          <h3 className="font-serif text-xl font-600 text-moss-800">House rules & terms</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {HOUSE_RULES.map((r) => (
              <li key={r} className="flex items-start gap-2.5 text-sm text-moss-700/80">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-moss-400" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-moss-800 py-14 text-cream/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2.5 text-cream">
            <img src="/logo.jpg" alt="Peony by Dhiya logo" className="h-10 w-10 rounded-full ring-2 ring-cream/30" />
            <span className="leading-tight">
              <span className="block font-serif text-xl font-600">{STAY.name}</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-cream/60">{STAY.brandLine}</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm italic text-cream/60">
            Where every stay blossoms into a beautiful memory.
          </p>
          <p className="mt-2 max-w-xs text-sm text-cream/50">
            A private villa escape in {STAY.locationFull}.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-cream">Get in touch</p>
          <a href={`tel:${STAY.phoneDisplay.replace(/\s/g, "")}`} className="mt-2 block transition hover:text-cream">
            {STAY.phoneDisplay}
          </a>
          <p>{STAY.email}</p>
          <a
            href={STAY.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 text-cream/90 transition hover:text-cream"
          >
            <span>📍</span> {STAY.locationFull} — get directions
          </a>
          <br />
          <a
            href={STAY.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-cream/90 transition hover:text-cream"
          >
            <span>◎</span> @peony_farmstay
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-cream/10 px-5 pt-6 text-xs text-cream/40 sm:px-6">
        © {new Date().getFullYear()} {STAY.name} by Dhiya. A private villa escape near Hoskote.
      </div>
    </footer>
  );
}
