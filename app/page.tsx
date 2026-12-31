"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Play,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type WorkItem = { image: string; category: string; title: string };

const services = [
  [
    "01",
    "Logo design",
    "A clean logo people can recognise on your sign, shirt, flyer or social page.",
  ],
  [
    "02",
    "Branding",
    "We put your name and logo on shirts, caps, souvenirs and business materials.",
  ],
  [
    "03",
    "Signs & numbers",
    "Shop signs, signposts, gate signs, street signs, room numbers and house address numbers.",
  ],
  [
    "04",
    "Prints & stickers",
    "Flyers, posters, stickers, burial stickers, labels and custom printed materials.",
  ],
  [
    "05",
    "Awards & plaques",
    "Trophies, medals, plaques and special awards for schools, churches, events and businesses.",
  ],
  [
    "06",
    "Stamps & finishing",
    "Rubber stamps, keyholders and the small details that make your business look complete.",
  ],
];

const serviceImages: Record<string, string> = {
  "Logo design": "IMG-20261231-WA0037.jpg",
  Branding: "IMG-20261231-WA0055.jpg",
  "Signs & numbers": "IMG-20261231-WA0034.jpg",
  "Prints & stickers": "IMG-20261231-WA0047.jpg",
  "Awards & plaques": "IMG-20261231-WA0032.jpg",
  "Stamps & finishing": "IMG-20261231-WA0048.jpg",
};

const catalogue: WorkItem[] = [
  {
    image: "IMG-20261231-WA0037.jpg",
    category: "Logo & branding",
    title: "Logo production",
  },
  {
    image: "IMG-20261231-WA0055.jpg",
    category: "Logo & branding",
    title: "Branded shirts",
  },
  {
    image: "IMG-20261231-WA0051.jpg",
    category: "Logo & branding",
    title: "Branded caps",
  },
  {
    image: "IMG-20261231-WA0024.jpg",
    category: "Signs & numbers",
    title: "Illuminated shop sign",
  },
  {
    image: "IMG-20261231-WA0034.jpg",
    category: "Signs & numbers",
    title: "Front sign lettering",
  },
  {
    image: "IMG-20261231-WA0038.jpg",
    category: "Signs & numbers",
    title: "Night sign finish",
  },
  {
    image: "IMG-20261231-WA0032.jpg",
    category: "Awards & plaques",
    title: "Custom award plaque",
  },
  {
    image: "IMG-20261231-WA0011.jpg",
    category: "Awards & plaques",
    title: "Trophy set",
  },
  {
    image: "IMG-20261231-WA0039.jpg",
    category: "Awards & plaques",
    title: "Medals and ribbons",
  },
  {
    image: "IMG-20261231-WA0047.jpg",
    category: "Prints & stickers",
    title: "Rubber stamps",
  },
  {
    image: "IMG-20261231-WA0048.jpg",
    category: "Prints & stickers",
    title: "Stamp finishing",
  },
  {
    image: "IMG-20261231-WA0057.jpg",
    category: "Prints & stickers",
    title: "Personalised keyholders",
  },
];

const archivePhotos = [
  "IMG-20261231-WA0006.jpg",
  "IMG-20261231-WA0009.jpg",
  "IMG-20261231-WA0010.jpg",
  "IMG-20261231-WA0011.jpg",
  "IMG-20261231-WA0012.jpg",
  "IMG-20261231-WA0013.jpg",
  "IMG-20261231-WA0014.jpg",
  "IMG-20261231-WA0015.jpg",
  "IMG-20261231-WA0016.jpg",
  "IMG-20261231-WA0017.jpg",
  "IMG-20261231-WA0018.jpg",
  "IMG-20261231-WA0019.jpg",
  "IMG-20261231-WA0020.jpg",
  "IMG-20261231-WA0021.jpg",
  "IMG-20261231-WA0022.jpg",
  "IMG-20261231-WA0023.jpg",
  "IMG-20261231-WA0024.jpg",
  "IMG-20261231-WA0025.jpg",
  "IMG-20261231-WA0026.jpg",
  "IMG-20261231-WA0027.jpg",
  "IMG-20261231-WA0028.jpg",
  "IMG-20261231-WA0029.jpg",
  "IMG-20261231-WA0030.jpg",
  "IMG-20261231-WA0031.jpg",
  "IMG-20261231-WA0032.jpg",
  "IMG-20261231-WA0033.jpg",
  "IMG-20261231-WA0034.jpg",
  "IMG-20261231-WA0035.jpg",
  "IMG-20261231-WA0036.jpg",
  "IMG-20261231-WA0037.jpg",
  "IMG-20261231-WA0038.jpg",
  "IMG-20261231-WA0039.jpg",
  "IMG-20261231-WA0040.jpg",
  "IMG-20261231-WA0041.jpg",
  "IMG-20261231-WA0042.jpg",
  "IMG-20261231-WA0043.jpg",
  "IMG-20261231-WA0044.jpg",
  "IMG-20261231-WA0045.jpg",
  "IMG-20261231-WA0046.jpg",
  "IMG-20261231-WA0047.jpg",
  "IMG-20261231-WA0048.jpg",
  "IMG-20261231-WA0049.jpg",
  "IMG-20261231-WA0050.jpg",
  "IMG-20261231-WA0051.jpg",
  "IMG-20261231-WA0052.jpg",
  "IMG-20261231-WA0053.jpg",
  "IMG-20261231-WA0054.jpg",
  "IMG-20261231-WA0055.jpg",
  "IMG-20261231-WA0056.jpg",
  "IMG-20261231-WA0057.jpg",
];

const fullCatalogue: WorkItem[] = [
  ...catalogue,
  ...archivePhotos
    .filter((image) => !catalogue.some((item) => item.image === image))
    .map((image) => ({
      image,
      category: "More work",
      title: "Rainbow Arts work",
    })),
];

const videoStories = [
  {
    file: "VID-20261231-WA0062.mp4",
    title: "Making the sign",
    note: "Workshop process",
  },
  {
    file: "VID-20261231-WA0063.mp4",
    title: "Installing the sign",
    note: "On-site finish",
  },
  {
    file: "VID-20261231-WA0058.mp4",
    title: "Lettering by hand",
    note: "Detail work",
  },
  {
    file: "VID-20261231-WA0061.mp4",
    title: "Bringing it together",
    note: "Large-format work",
  },
];

const heroSlides = [
  {
    type: "image",
    file: "IMG-20261231-WA0024.jpg",
    label: "Illuminated signage",
  },
  { type: "video", file: "VID-20261231-WA0062.mp4", label: "Making the sign" },
  {
    type: "image",
    file: "IMG-20261231-WA0038.jpg",
    label: "Night sign finish",
  },
  {
    type: "video",
    file: "VID-20261231-WA0063.mp4",
    label: "On-site installation",
  },
  {
    type: "image",
    file: "IMG-20261231-WA0011.jpg",
    label: "Awards and trophies",
  },
  { type: "video", file: "VID-20261231-WA0058.mp4", label: "Hand finishing" },
];

const visualWall = [
  {
    type: "image",
    file: "IMG-20261231-WA0034.jpg",
    title: "Shopfront lettering",
  },
  {
    type: "video",
    file: "VID-20261231-WA0061.mp4",
    title: "Large-format artwork",
  },
  {
    type: "image",
    file: "IMG-20261231-WA0032.jpg",
    title: "Custom award plaque",
  },
  { type: "image", file: "IMG-20261231-WA0055.jpg", title: "Branded shirts" },
  { type: "video", file: "VID-20261231-WA0058.mp4", title: "Work by hand" },
  { type: "image", file: "IMG-20261231-WA0051.jpg", title: "Branded caps" },
  {
    type: "image",
    file: "IMG-20261231-WA0039.jpg",
    title: "Medals and ribbons",
  },
  {
    type: "video",
    file: "VID-20261231-WA0063.mp4",
    title: "Sign installation",
  },
  { type: "image", file: "IMG-20261231-WA0047.jpg", title: "Rubber stamps" },
  {
    type: "image",
    file: "IMG-20261231-WA0057.jpg",
    title: "Personalised keyholders",
  },
];

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [category, setCategory] = useState("All work");
  const [heroSlide, setHeroSlide] = useState(0);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [enquiry, setEnquiry] = useState({
    name: "",
    phone: "",
    need: "",
    deadline: "",
    details: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy > *",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.2,
        },
      );
      gsap.fromTo(
        ".hero-art",
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6, ease: "power3.out" },
      );
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%" },
          },
        );
      });
      gsap.to(".marquee-track", {
        xPercent: -20,
        duration: 18,
        ease: "none",
        repeat: -1,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(
      () => setHeroSlide((current) => (current + 1) % heroSlides.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenu(false);
  const openEnquiry = (work: WorkItem) => setSelectedWork(work);
  const sendEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedWork || !enquiry.name || !enquiry.phone || !enquiry.need)
      return;
    const message = `Hello Rainbow Arts, I want to enquire about ${selectedWork.title}.\n\nName: ${enquiry.name}\nPhone: ${enquiry.phone}\nWhat I need: ${enquiry.need}\nWhen I need it: ${enquiry.deadline || "Not sure yet"}\nMore details: ${enquiry.details || "None"}`;
    window.open(
      `https://wa.me/2348038738932?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSelectedWork(null);
    setEnquiry({ name: "", phone: "", need: "", deadline: "", details: "" });
  };

  return (
    <main ref={root}>
      <nav className="nav">
        <a className="brand" href="#top" onClick={closeMenu}>
          <img
            className="brand-logo"
            src="/assets/rainbow-arts-logo.svg"
            alt="Rainbow Arts"
          />
        </a>
        <div className={menu ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>
            Our work
          </a>
          <a href="#services" onClick={closeMenu}>
            What we do
          </a>
          <a href="#location" onClick={closeMenu}>
            Location
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
        <a
          href="https://wa.me/2348038738932?text=Hello%20Rainbow%20Arts%2C%20I%20want%20to%20make%20an%20enquiry"
          className="nav-cta"
        >
          Start a project <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Design · Print · Brand · Build</p>
          <h1>
            Make your
            <br />
            <em>name</em> visible.
          </h1>
          <p className="hero-note">
            We design, print and produce the things your business, event,
            church, school or home needs.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button button-dark">
              See our work <ArrowUpRight size={17} />
            </a>
            <a href="#services" className="text-link">
              What can we make? <ChevronDown size={15} />
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-media" key={heroSlides[heroSlide].file}>
            {heroSlides[heroSlide].type === "video" ? (
              <video
                autoPlay
                muted
                playsInline
                src={`/assets/${heroSlides[heroSlide].file}`}
              />
            ) : (
              <img
                src={`/assets/${heroSlides[heroSlide].file}`}
                alt={heroSlides[heroSlide].label}
              />
            )}
          </div>
          <div className="hero-stamp">
            Made
            <br />
            <b>for you</b>
          </div>
          <div className="hero-caption">
            {heroSlides[heroSlide].label} / Rainbow Arts
          </div>
          <div className="hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.file}
                aria-label={`Show ${slide.label}`}
                className={index === heroSlide ? "active" : ""}
                onClick={() => setHeroSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          SIGNAGE <span>✦</span> BRANDING <span>✦</span> PRINTS <span>✦</span>{" "}
          TROPHIES <span>✦</span> STAMPS <span>✦</span> SIGNAGE <span>✦</span>{" "}
          BRANDING <span>✦</span> PRINTS <span>✦</span>
        </div>
      </div>

      <section className="visual-wall" id="showcase">
        <div className="wall-heading">
          <p className="eyebrow">Work speaks first</p>
          <h2>
            See what
            <br />
            <em>we make.</em>
          </h2>
        </div>
        <div className="wall-grid">
          {visualWall.map((item) => {
            const work: WorkItem = {
              image: item.file,
              category:
                item.type === "video" ? "Workshop" : "Rainbow Arts work",
              title: item.title,
            };
            return (
              <button
                className="wall-card"
                key={`${item.type}-${item.file}`}
                onClick={() => openEnquiry(work)}
                aria-label={`Enquire about ${item.title}`}
              >
                {item.type === "video" ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    src={`/assets/${item.file}`}
                  />
                ) : (
                  <img src={`/assets/${item.file}`} alt={item.title} />
                )}
                <span>
                  {item.title}
                  <small>
                    Tap to enquire <ArrowUpRight size={14} />
                  </small>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="intro section reveal">
        <p className="eyebrow">Built for real businesses</p>
        <h2>
          From the first idea
          <br />
          to the final <em>finish.</em>
        </h2>
        <div className="intro-grid">
          <p>
            Rainbow Arts helps people and businesses look the part. From a fresh
            logo to the sign above your shop, we handle the details that make
            your name stand out.
          </p>
          <p>
            Everything you see here comes from our actual work — signs made by
            hand, awards finished with care and branding made for people in our
            community.
          </p>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">The Rainbow Arts catalogue</p>
            <h2>
              Find the work
              <br />
              <em>you need.</em>
            </h2>
          </div>
          <p className="side-copy">
            Tap any project to see related work and send a direct enquiry. The
            full photo archive is included below.
          </p>
        </div>
        <div className="catalogue-tabs reveal">
          {[
            "All work",
            "Logo & branding",
            "Signs & numbers",
            "Awards & plaques",
            "Prints & stickers",
            "More work",
          ].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="catalogue-grid">
          {fullCatalogue
            .filter(
              (item) => category === "All work" || item.category === category,
            )
            .map((item) => (
              <button
                key={item.image}
                className="catalogue-item reveal"
                onClick={() => openEnquiry(item)}
              >
                <img src={`/assets/${item.image}`} alt={item.title} />
                <span className="catalogue-meta">
                  <b>{item.title}</b>
                  <small>{item.category}</small>
                </span>
                <span className="gallery-label">
                  Enquire about this <ArrowUpRight size={14} />
                </span>
              </button>
            ))}
        </div>
      </section>

      <section className="process section">
        <div className="process-card reveal">
          <p className="eyebrow">How it works</p>
          <h2>
            Tell us what
            <br />
            you need.
          </h2>
          <p>
            Send a message, show us your idea and we will guide you from there.
            We work with your size, your budget and your deadline.
          </p>
          <a href="#contact" className="button button-light">
            Make an enquiry <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="process-video reveal">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/IMG-20261231-WA0034.jpg"
          >
            <source src="/assets/VID-20261231-WA0062.mp4" type="video/mp4" />
          </video>
          <div className="video-play">
            <Play size={19} fill="currentColor" />
          </div>
          <span>In the workshop</span>
        </div>
      </section>

      <section className="video-section section">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">Inside the workshop</p>
            <h2>
              See the work
              <br />
              <em>come alive.</em>
            </h2>
          </div>
          <p className="side-copy">
            Real production clips from Rainbow Arts. Every clip starts muted, so
            the page stays calm on mobile.
          </p>
        </div>
        <div className="video-grid">
          {videoStories.map((video) => (
            <article className="video-card reveal" key={video.file}>
              <video
                controls
                muted
                playsInline
                preload="metadata"
                poster="/assets/IMG-20261231-WA0034.jpg"
              >
                <source src={`/assets/${video.file}`} type="video/mp4" />
              </video>
              <div>
                <p>{video.note}</p>
                <h3>{video.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">What we do</p>
            <h2>
              Good work,
              <br />
              <em>properly done.</em>
            </h2>
          </div>
          <p className="side-copy">
            Tap a service to start an enquiry, or use the direct WhatsApp button
            at the bottom.
          </p>
        </div>
        <div className="service-list">
          {services.map(([num, title, copy]) => (
            <button
              className="service-row reveal"
              key={num}
              onClick={() =>
                openEnquiry({
                  image: serviceImages[title],
                  category: "Rainbow Arts service",
                  title,
                })
              }
            >
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <ArrowUpRight className="service-arrow" size={21} />
            </button>
          ))}
        </div>
      </section>

      <section className="maker-section">
        <div className="maker-media">
          <video
            autoPlay
            muted
            loop
            playsInline
            src="/assets/VID-20261231-WA0061.mp4"
          />
        </div>
        <div className="maker-copy">
          <p className="eyebrow">The maker behind the work</p>
          <h2>
            Made by hand.
            <br />
            <em>Made to last.</em>
          </h2>
          <p>
            From the first cut to the final installation, this is the person and
            process behind Rainbow Arts.
          </p>
          <a
            className="button button-dark"
            href="https://wa.me/2348038738932?text=Hello%20Rainbow%20Arts%2C%20I%20want%20to%20make%20an%20enquiry"
          >
            Speak to the maker <MessageCircle size={17} />
          </a>
        </div>
      </section>

      <section className="location-section section" id="location">
        <div>
          <p className="eyebrow">Find Rainbow Arts</p>
          <h2>
            Come and see
            <br />
            <em>the work.</em>
          </h2>
        </div>
        <div className="location-card">
          <MapPin size={22} />
          <p>Workshop landmark</p>
          <h3>Opposite Stephen Keshi Stadium</h3>
          <span>Biosa Amantu Street, Asaba, Delta State, Nigeria</span>
          <a
            className="button button-dark"
            href="https://www.google.com/maps/search/?api=1&query=Stephen+Keshi+Stadium+Biosa+Amantu+Street+Asaba"
            target="_blank"
            rel="noreferrer"
          >
            Open location in Maps <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="cta-inner reveal">
          <p className="eyebrow">Have something in mind?</p>
          <h2>
            Let&apos;s make
            <br />
            <em>it visible.</em>
          </h2>
          <a
            className="button button-dark"
            href="https://wa.me/2348038738932?text=Hello%20Rainbow%20Arts%2C%20I%20want%20to%20make%20an%20enquiry"
          >
            Talk to Rainbow Arts <MessageCircle size={17} />
          </a>
        </div>
        <div className="cta-orb" />
      </section>

      <footer>
        <div className="footer-brand">
          <img
            className="footer-logo"
            src="/assets/rainbow-arts-logo.svg"
            alt="Rainbow Arts"
          />
        </div>
        <p>
          Custom branding and creative production.
          <br />
          Made in Nigeria.
          <br />
          +234 803 873 8932
        </p>
        <div className="footer-links">
          <a href="#work">
            Instagram <Instagram size={15} />
          </a>
          <a href="https://wa.me/2348038738932">
            WhatsApp <MessageCircle size={15} />
          </a>
        </div>
        <small>© {new Date().getFullYear()} Rainbow Arts</small>
      </footer>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button aria-label="Close">
            <X />
          </button>
          <img
            src={`/assets/${lightbox}`}
            alt="Rainbow Arts project enlarged"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      {selectedWork && (
        <div
          className="enquiry-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Enquire about ${selectedWork.title}`}
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="enquiry-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="enquiry-close"
              onClick={() => setSelectedWork(null)}
              aria-label="Close enquiry"
            >
              <X />
            </button>
            <div className="enquiry-preview">
              {selectedWork.image.endsWith(".mp4") ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  src={`/assets/${selectedWork.image}`}
                />
              ) : (
                <img
                  src={`/assets/${selectedWork.image}`}
                  alt={selectedWork.title}
                />
              )}
              <div>
                <p className="eyebrow">Rainbow Arts catalogue</p>
                <h2>{selectedWork.title}</h2>
                <span>{selectedWork.category}</span>
                <a
                  className="direct-talk"
                  href="https://wa.me/2348038738932?text=Hello%20Rainbow%20Arts%2C%20I%20want%20to%20talk%20about%20a%20project"
                  target="_blank"
                  rel="noreferrer"
                >
                  Talk directly <MessageCircle size={16} />
                </a>
              </div>
            </div>
            <form onSubmit={sendEnquiry}>
              <p className="enquiry-intro">
                Tell Mr Rainbow what you want made. This opens WhatsApp with
                your details ready to send.
              </p>
              <div className="related-work">
                <p>More Rainbow Arts work</p>
                <div>
                  {fullCatalogue
                    .filter((item) => item.image !== selectedWork.image)
                    .slice(0, 4)
                    .map((item) => (
                      <button
                        key={item.image}
                        type="button"
                        onClick={() => openEnquiry(item)}
                      >
                        <img src={`/assets/${item.image}`} alt={item.title} />
                      </button>
                    ))}
                </div>
              </div>
              <label>
                Your name
                <input
                  required
                  value={enquiry.name}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </label>
              <label>
                Phone number
                <input
                  required
                  type="tel"
                  value={enquiry.phone}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, phone: e.target.value })
                  }
                  placeholder="080..."
                />
              </label>
              <label>
                What do you need?
                <select
                  required
                  value={enquiry.need}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, need: e.target.value })
                  }
                >
                  <option value="">Choose one</option>
                  <option>Logo design</option>
                  <option>Shirt or cap branding</option>
                  <option>Sign or signpost</option>
                  <option>Stamp</option>
                  <option>Flyer, sticker or poster</option>
                  <option>Trophy, plaque or award</option>
                  <option>Room or house number</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                When do you need it?
                <input
                  type="text"
                  value={enquiry.deadline}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, deadline: e.target.value })
                  }
                  placeholder="e.g. next Friday"
                />
              </label>
              <label>
                More details
                <textarea
                  value={enquiry.details}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, details: e.target.value })
                  }
                  placeholder="Size, quantity, colour or any useful detail"
                  rows={3}
                />
              </label>
              <button
                className="button button-dark enquiry-submit"
                type="submit"
              >
                Send enquiry on WhatsApp <MessageCircle size={17} />
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
