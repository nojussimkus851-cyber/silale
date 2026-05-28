import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Facebook,
  Star,
  Flame,
  ChevronRight,
  UtensilsCrossed,
  Truck,
} from "lucide-react";
import heroFood from "@/assets/hero-food.jpg";
import burgerImg from "@/assets/burger.jpg";
import tortillaImg from "@/assets/tortilla.jpg";
import friesImg from "@/assets/fries.jpg";
import wingsImg from "@/assets/wings.jpg";
import stripsImg from "@/assets/strips.jpg";
import xlBurgerImg from "@/assets/xl-burger.jpg";
import shakeImg from "@/assets/shake.jpg";

const PHONE = "+370 678 69060";
const PHONE_TEL = "+37067869060";
const FB_DAILY =
  "https://www.facebook.com/share/1Cwi9VNQb9/?mibextid=wwXIfr";
const FB_PAGE = "https://www.facebook.com/share/1Cwi9VNQb9/?mibextid=wwXIfr";
const ADDRESS = "Dariaus ir Girėno g. 16, Šilalė";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Traški Vištiena – greitas maistas Šilalėje | Mėsainiai, vištiena, tortilijos",
      },
      {
        name: "description",
        content:
          "Traški Vištiena Šilalėje – mėsainiai, vištiena, tortilijos, kompleksai ir dienos pietūs. Užsisakykite telefonu +370 678 69060. Paruošiame per 10–15 min.",
      },
      {
        name: "keywords",
        content:
          "greitas maistas Šilalė, mėsainiai Šilalė, vištiena Šilalė, maistas išsinešimui Šilalė, užsisakyti maistą Šilalėje, dienos pietūs Šilalė",
      },
      { property: "og:type", content: "restaurant" },
      {
        property: "og:title",
        content: "Traški Vištiena – greitas maistas Šilalėje",
      },
      {
        property: "og:description",
        content:
          "Mėsainiai, vištiena, tortilijos ir dienos pietūs. Skambinkite +370 678 69060.",
      },
      { property: "og:locale", content: "lt_LT" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Traški Vištiena",
          image: "/og.jpg",
          servesCuisine: ["Greitas maistas", "Mėsainiai", "Vištiena"],
          priceRange: "€€",
          telephone: PHONE,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Dariaus ir Girėno g. 16",
            addressLocality: "Šilalė",
            addressCountry: "LT",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
              ],
              opens: "10:00",
              closes: "21:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Saturday", "Sunday"],
              opens: "11:00",
              closes: "22:00",
            },
          ],
          sameAs: [FB_PAGE],
        }),
      },
    ],
  }),
  component: Index,
});

const popular = [
  { name: "Traškios vištienos juostelės", price: "6,60 €", img: stripsImg, tag: "Bestseleris" },
  { name: "XL mėsainis", price: "6,00 €", img: xlBurgerImg, tag: "XL" },
  { name: "Vištienos mėsainis", price: "5,00 €", img: burgerImg, tag: "Klasika" },
  { name: "Tortilija su vištiena", price: "6,00 €", img: tortillaImg, tag: "Naujiena" },
  { name: "Sparneliai", price: "6,00 €", img: wingsImg, tag: "Aštru" },
  { name: "Bulvytės", price: "3,00 €", img: friesImg, tag: "Garnyras" },
];

type MenuGroup = { title: string; items: { name: string; price: string }[] };

const menu: MenuGroup[] = [
  {
    title: "Vištiena & užkandžiai",
    items: [
      { name: "Traškios vištienos juostelės", price: "6,60 € / 7,60 €" },
      { name: "Sparneliai", price: "6,00 € / 7,00 €" },
      { name: "Cezario salotos", price: "6,00 € / 7,00 €" },
      { name: "Bulvytės", price: "3,00 €" },
      { name: "Naminiai bulvių traškučiai", price: "3,50 €" },
      { name: "Amerikietiškos bulvytės", price: "3,50 €" },
    ],
  },
  {
    title: "Burgeriai, tortilijos, panini",
    items: [
      { name: "Vištienos mėsainis", price: "5,00 €" },
      { name: "XL mėsainis", price: "6,00 €" },
      { name: "Mėsainis su vištiena ir šonine", price: "6,00 €" },
      { name: "Tortilija su vištiena", price: "6,00 €" },
      { name: "Tortilija su šonine", price: "6,80 €" },
      { name: "Panini su vištiena", price: "6,00 €" },
      { name: "Kasadilija", price: "6,50 €" },
      { name: "Čeburekas", price: "2,00 €" },
    ],
  },
  {
    title: "Kompleksai",
    items: [
      { name: "Sparnelių kompleksas", price: "6,60 € / 7,60 €" },
      { name: "Juostelių kompleksas", price: "7,30 € / 8,30 €" },
      { name: "XL mėsainio kompleksas", price: "7,80 €" },
      { name: "Tortilijos kompleksas", price: "7,80 €" },
      { name: "Panini kompleksas", price: "7,80 €" },
    ],
  },
  {
    title: "Draugų rinkiniai",
    items: [
      { name: "Sparneliai + bulvytės", price: "13,50 €" },
      { name: "Mix rinkinys", price: "14,50 €" },
      { name: "Juostelės + bulvytės", price: "15,50 €" },
    ],
  },
  {
    title: "Mini užkandžiai",
    items: [
      { name: "Khinkali", price: "5,30 €" },
      { name: "Gyoza (vištiena / kiauliena)", price: "5,30 €" },
      { name: "Mini picos", price: "5,30 €" },
      { name: "Mini čeburekai", price: "5,30 €" },
    ],
  },
  {
    title: "Gėrimai",
    items: [
      { name: "Kokteilis – braškių", price: "2,50 €" },
      { name: "Kokteilis – bananų", price: "2,50 €" },
      { name: "Kokteilis – karamelės", price: "2,50 €" },
      { name: "Kokteilis – miško uogų", price: "2,50 €" },
      { name: "Gaivieji gėrimai", price: "2,50 €" },
      { name: "Naminiai limonadai", price: "2,50 €" },
    ],
  },
];

const reviews = [
  {
    name: "Rūta J.",
    text: "Geriausias greitas maistas Šilalėje! Vištiena tikrai traški, o aptarnavimas labai greitas. Užsisakau bent kartą per savaitę.",
    stars: 5,
  },
  {
    name: "Mantas P.",
    text: "XL mėsainis – stipru. Sotus, šviežias, mėsos daug. Dienos pietūs už tokią kainą – tiesiog top.",
    stars: 5,
  },
  {
    name: "Ieva S.",
    text: "Tortilijos labai skanios, kokteiliai – wow. Šeimai užsakome reguliariai išsinešimui.",
    stars: 5,
  },
  {
    name: "Tomas K.",
    text: "Sparneliai – mano favoritas. Visada šilti, traškūs, paruošia greitai. Rekomenduoju!",
    stars: 4,
  },
];

const gallery = [
  { src: stripsImg, alt: "Traškios vištienos juostelės su padažu" },
  { src: xlBurgerImg, alt: "XL mėsainis su sūriu ir šonine" },
  { src: tortillaImg, alt: "Tortilija su vištiena ir daržovėmis" },
  { src: wingsImg, alt: "Vištienos sparneliai su aštriu padažu" },
  { src: burgerImg, alt: "Sultingas vištienos mėsainis" },
  { src: friesImg, alt: "Traškios bulvytės raudoname inde" },
  { src: shakeImg, alt: "Braškių pieno kokteilis" },
  { src: heroFood, alt: "Greitas maistas Šilalėje" },
];

function Index() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-lg border-b border-border shadow-soft"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-red text-primary-foreground shadow-red">
              <Flame className="h-5 w-5" />
            </span>
            <span
              className={`font-display font-bold text-lg tracking-tight ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              Traški Vištiena
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {[
              ["Meniu", "#meniu"],
              ["Dienos pietūs", "#pietus"],
              ["Galerija", "#galerija"],
              ["Atsiliepimai", "#atsiliepimai"],
              ["Kontaktai", "#kontaktai"],
            ].map(([l, h]) => (
              <a
                key={h}
                href={h}
                className={`transition-colors hover:text-primary ${
                  scrolled ? "text-foreground" : "text-white/90"
                }`}
              >
                {l}
              </a>
            ))}
          </nav>
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-red px-4 py-2 text-sm font-semibold text-primary-foreground shadow-red transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" /> Skambinti
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="hero"
        className="relative min-h-[100svh] flex items-center overflow-hidden bg-gradient-hero"
      >
        <div className="absolute inset-0">
          <img
            src={heroFood}
            alt="Traški vištiena ir mėsainiai – greitas maistas Šilalėje"
            className="h-full w-full object-cover opacity-40"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-28 pb-20 w-full">
          <div className="max-w-2xl animate-float-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 backdrop-blur border border-primary/40 px-3 py-1 text-xs font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Šilalė · Greitas maistas
            </span>
            <h1 className="mt-5 text-white font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-balance">
              Traški Vištiena –{" "}
              <span className="text-primary">mėsainiai, vištiena,</span>{" "}
              tortilijos ir daugiau
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-xl">
              Šviežias greitas maistas Šilalėje. Paruošiame per{" "}
              <span className="font-semibold text-white">10–15 min.</span>
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-red px-7 py-4 text-base font-semibold text-primary-foreground shadow-red hover:scale-[1.03] active:scale-95 transition-transform"
              >
                <Phone className="h-5 w-5" /> Skambinti dabar
              </a>
              <a
                href="#meniu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-foreground hover:bg-white/90 transition"
              >
                Peržiūrėti meniu <ChevronRight className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { icon: Clock, label: "10–15 min" },
                { icon: UtensilsCrossed, label: "Šviežias maistas" },
                { icon: Truck, label: "Išsinešimui" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-white/90">
                  <Icon className="h-5 w-5 text-primary mb-1" />
                  <div className="text-xs font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POPULIARIAUSI */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                Populiariausi
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-foreground text-balance">
                Mėgstamiausi patiekalai
              </h2>
            </div>
            <a
              href="#meniu"
              className="text-sm font-semibold text-primary hover:text-primary-deep inline-flex items-center gap-1"
            >
              Visas meniu <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {popular.map((item, i) => (
              <article
                key={item.name}
                className="group relative overflow-hidden rounded-3xl bg-card shadow-card hover:shadow-red transition-all duration-500 hover:-translate-y-1"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="aspect-[4/5] sm:aspect-square overflow-hidden bg-muted">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    width={600}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <span className="absolute top-3 left-3 rounded-full bg-gradient-red px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-red">
                  {item.tag}
                </span>
                <div className="p-4 sm:p-5">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground leading-tight">
                    {item.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">
                      {item.price}
                    </span>
                    <a
                      href={`tel:${PHONE_TEL}`}
                      aria-label={`Užsakyti ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background hover:bg-primary transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIENOS PIETŪS */}
      <section
        id="pietus"
        className="relative py-20 sm:py-28 bg-gradient-red overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-black/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 text-center text-primary-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            Tik šiandien
          </span>
          <h2 className="mt-5 text-4xl sm:text-6xl font-bold text-balance">
            Dienos pietūs šiandien
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
            Kasdien skirtingi, visada šviežiai paruošti. Sužinokite šios dienos
            meniu telefonu arba Facebook’e.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-bold text-primary shadow-card hover:scale-[1.03] active:scale-95 transition-transform"
            >
              <Phone className="h-5 w-5" /> Skambinti užsisakyti
            </a>
            <a
              href={FB_DAILY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-7 py-4 text-base font-bold text-white hover:bg-white hover:text-primary transition"
            >
              <Facebook className="h-5 w-5" /> Facebook dienos pietūs
            </a>
          </div>

          <p className="mt-6 text-white/80 text-sm">
            {PHONE} · {ADDRESS}
          </p>
        </div>
      </section>

      {/* PILNAS MENIU */}
      <section id="meniu" className="py-20 sm:py-28 bg-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Meniu
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-foreground text-balance">
              Pilnas mūsų pasiūlymas
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Nuo traškios vištienos iki sodrių mėsainių – kiekvienam pagal
              skonį.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {menu.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl bg-card shadow-card p-6 sm:p-8 border border-border"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-5 pb-4 border-b-2 border-primary/20 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((it) => (
                    <li
                      key={it.name}
                      className="flex items-baseline gap-3 group"
                    >
                      <span className="text-foreground font-medium text-[15px] flex-shrink-0">
                        {it.name}
                      </span>
                      <span className="flex-1 border-b border-dashed border-border/80 translate-y-[-4px]" />
                      <span className="text-primary font-bold whitespace-nowrap">
                        {it.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-red px-8 py-4 text-base font-semibold text-primary-foreground shadow-red hover:scale-[1.03] transition-transform"
            >
              <Phone className="h-5 w-5" /> Užsisakyti telefonu
            </a>
          </div>
        </div>
      </section>

      {/* ATSILIEPIMAI */}
      <section id="atsiliepimai" className="py-20 sm:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Atsiliepimai
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-foreground text-balance">
              Ką sako klientai
            </h2>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <span className="text-foreground">4.8 / 5</span>
              <span className="text-muted-foreground">· 240+ atsiliepimų</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((r) => (
              <article
                key={r.name}
                className="rounded-3xl bg-card border border-border shadow-card p-6 hover:shadow-red transition-shadow"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-foreground text-[15px] leading-relaxed">
                  „{r.text}"
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-red text-primary-foreground font-bold text-sm">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      {r.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Google atsiliepimas
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIJA */}
      <section id="galerija" className="py-20 sm:py-28 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Galerija
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-foreground text-balance">
              Maistas, kurio užsisakai akimis
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {gallery.map((g, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl bg-muted ${
                  i === 0 || i === 4
                    ? "md:row-span-2 md:aspect-auto aspect-square"
                    : "aspect-square"
                }`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKTAI */}
      <section id="kontaktai" className="py-20 sm:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
            <div>
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                Kontaktai
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-foreground text-balance">
                Užsukite arba skambinkite
              </h2>
              <p className="mt-3 text-muted-foreground">
                Esame Šilalės centre. Visi užsakymai paruošiami šviežiai.
              </p>

              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      Adresas
                    </div>
                    <div className="text-foreground font-medium">
                      {ADDRESS}
                    </div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      Telefonas
                    </div>
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="text-foreground font-medium hover:text-primary"
                    >
                      {PHONE}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      Darbo laikas
                    </div>
                    <div className="text-foreground font-medium">
                      I–V: 10:00–21:00
                    </div>
                    <div className="text-foreground font-medium">
                      VI–VII: 11:00–22:00
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-red px-6 py-3.5 font-semibold text-primary-foreground shadow-red hover:scale-[1.03] transition-transform"
                >
                  <Phone className="h-4 w-4" /> Skambinti dabar
                </a>
                <a
                  href={FB_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground/10 bg-secondary px-6 py-3.5 font-semibold text-foreground hover:border-primary hover:text-primary transition"
                >
                  <Facebook className="h-4 w-4" /> Facebook
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-card min-h-[400px] border border-border">
              <iframe
                title="Traški Vištiena – Dariaus ir Girėno g. 16, Šilalė"
                src="https://www.google.com/maps?q=Dariaus+ir+Gir%C4%97no+g.+16,+%C5%A0ilal%C4%97&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[400px] border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink text-white/80 pt-16 pb-28 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-red text-primary-foreground">
                  <Flame className="h-5 w-5" />
                </span>
                <span className="font-display font-bold text-lg text-white">
                  Traški Vištiena
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed">
                Greitas maistas Šilalėje. Mėsainiai, vištiena, tortilijos,
                kompleksai ir dienos pietūs.
              </p>
            </div>
            <div className="text-sm">
              <div className="text-white font-semibold mb-3">Kontaktai</div>
              <div>{ADDRESS}</div>
              <a href={`tel:${PHONE_TEL}`} className="block mt-1 hover:text-white">
                {PHONE}
              </a>
            </div>
            <div className="text-sm">
              <div className="text-white font-semibold mb-3">Sek mus</div>
              <a
                href={FB_PAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Facebook className="h-4 w-4" /> Facebook
              </a>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-wrap justify-between gap-2">
            <span>© {new Date().getFullYear()} Traški Vištiena. Visos teisės saugomos.</span>
            <span>Šilalė · Lietuva</span>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE CALL */}
      <a
        href={`tel:${PHONE_TEL}`}
        className="sm:hidden fixed bottom-4 left-4 right-4 z-50 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-red px-6 py-4 font-bold text-primary-foreground shadow-red animate-pulse-ring"
      >
        <Phone className="h-5 w-5" /> Skambinti {PHONE}
      </a>
    </div>
  );
}
