"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Instagram, Menu, MessageCircle, Play, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  ["01", "Logo design", "A clean logo people can recognise on your sign, shirt, flyer or social page."],
  ["02", "Branding", "We put your name and logo on shirts, caps, souvenirs and business materials."],
  ["03", "Signs & numbers", "Shop signs, signposts, gate signs, street signs, room numbers and house address numbers."],
  ["04", "Prints & stickers", "Flyers, posters, stickers, burial stickers, labels and custom printed materials."],
  ["05", "Awards & plaques", "Trophies, medals, plaques and special awards for schools, churches, events and businesses."],
  ["06", "Stamps & finishing", "Rubber stamps, keyholders and the small details that make your business look complete."],
];

const gallery = [
  "IMG-20261231-WA0024.jpg", "IMG-20261231-WA0034.jpg", "IMG-20261231-WA0011.jpg", "IMG-20261231-WA0032.jpg",
  "IMG-20261231-WA0038.jpg", "IMG-20261231-WA0055.jpg", "IMG-20261231-WA0047.jpg", "IMG-20261231-WA0051.jpg",
  "IMG-20261231-WA0057.jpg", "IMG-20261231-WA0039.jpg", "IMG-20261231-WA0021.jpg", "IMG-20261231-WA0048.jpg",
];

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.2 });
      gsap.fromTo(".hero-art", { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      gsap.to(".marquee-track", { xPercent: -20, duration: 18, ease: "none", repeat: -1 });
    }, root);
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenu(false);

  return (
    <main ref={root}>
      <nav className="nav">
        <a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">R</span><span>RAINBOW<br /><i>ARTS</i></span></a>
        <div className={menu ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>Our work</a><a href="#services" onClick={closeMenu}>What we do</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
        <a href="https://wa.me/2348038738932?text=Hello%20Rainbow%20Arts%2C%20I%20want%20to%20make%20an%20enquiry" className="nav-cta">Start a project <ArrowUpRight size={16} /></a>
        <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy"><p className="eyebrow">Design · Print · Brand · Build</p><h1>Make your<br /><em>name</em> visible.</h1><p className="hero-note">We design, print and produce the things your business, event, church, school or home needs.</p><div className="hero-actions"><a href="#work" className="button button-dark">See our work <ArrowUpRight size={17} /></a><a href="#services" className="text-link">What can we make? <ChevronDown size={15} /></a></div></div>
        <div className="hero-art"><div className="hero-image" /><div className="hero-stamp">Made<br /><b>for you</b></div><div className="hero-caption">Rainbow Arts / Custom production studio</div></div>
      </section>

      <div className="marquee"><div className="marquee-track">SIGNAGE <span>✦</span> BRANDING <span>✦</span> PRINTS <span>✦</span> TROPHIES <span>✦</span> STAMPS <span>✦</span> SIGNAGE <span>✦</span> BRANDING <span>✦</span> PRINTS <span>✦</span></div></div>

      <section className="intro section reveal"><p className="eyebrow">Built for real businesses</p><h2>From the first idea<br />to the final <em>finish.</em></h2><div className="intro-grid"><p>Rainbow Arts helps people and businesses look the part. From a fresh logo to the sign above your shop, we handle the details that make your name stand out.</p><p>Everything you see here comes from our actual work — signs made by hand, awards finished with care and branding made for people in our community.</p></div></section>

      <section className="work section" id="work"><div className="section-head reveal"><div><p className="eyebrow">Selected work</p><h2>Things we have<br /><em>made.</em></h2></div><p className="side-copy">A small look at the signs, awards, branding and finishing that leave our workshop.</p></div><div className="gallery-grid">{gallery.map((image, i) => <button key={image} className={`gallery-item item-${i + 1} reveal`} onClick={() => setLightbox(image)}><img src={`/assets/${image}`} alt="Rainbow Arts project" /><span className="gallery-label">View project <ArrowUpRight size={14} /></span></button>)}</div></section>

      <section className="process section"><div className="process-card reveal"><p className="eyebrow">How it works</p><h2>Tell us what<br />you need.</h2><p>Send a message, show us your idea and we will guide you from there. We work with your size, your budget and your deadline.</p><a href="#contact" className="button button-light">Make an enquiry <ArrowUpRight size={17} /></a></div><div className="process-video reveal"><video autoPlay muted loop playsInline poster="/assets/IMG-20261231-WA0034.jpg"><source src="/assets/VID-20261231-WA0062.mp4" type="video/mp4" /></video><div className="video-play"><Play size={19} fill="currentColor" /></div><span>In the workshop</span></div></section>

      <section className="services section" id="services"><div className="section-head reveal"><div><p className="eyebrow">What we do</p><h2>Good work,<br /><em>properly done.</em></h2></div><p className="side-copy">Simple services, clear process and a finish you will be proud to put your name on.</p></div><div className="service-list">{services.map(([num, title, copy]) => <div className="service-row reveal" key={num}><span>{num}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight className="service-arrow" size={21} /></div>)}</div></section>

      <section className="cta" id="contact"><div className="cta-inner reveal"><p className="eyebrow">Have something in mind?</p><h2>Let&apos;s make<br /><em>it visible.</em></h2><a className="button button-dark" href="https://wa.me/2348038738932?text=Hello%20Rainbow%20Arts%2C%20I%20want%20to%20make%20an%20enquiry">Talk to Rainbow Arts <MessageCircle size={17} /></a></div><div className="cta-orb" /></section>

      <footer><div className="footer-brand"><span className="brand-mark">R</span><span>RAINBOW<br /><i>ARTS</i></span></div><p>Custom branding and creative production.<br />Made in Nigeria.<br />+234 803 873 8932</p><div className="footer-links"><a href="#work">Instagram <Instagram size={15} /></a><a href="https://wa.me/2348038738932">WhatsApp <MessageCircle size={15} /></a></div><small>© {new Date().getFullYear()} Rainbow Arts</small></footer>

      {lightbox && <div className="lightbox" onClick={() => setLightbox(null)}><button aria-label="Close"><X /></button><img src={`/assets/${lightbox}`} alt="Rainbow Arts project enlarged" onClick={(e) => e.stopPropagation()} /></div>}
    </main>
  );
}
