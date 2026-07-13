"use client";

import Image from "next/image";
import { useState } from "react";

const navItems = [
  ["Home", "home"],
  ["Experience", "experience"],
  ["Portfolio", "portfolio"],
  ["About", "about"],
  ["FAQ", "faq"],
  ["Book", "book"],
] as const;

const portfolio = [
  {
    src: "/hamsatattoo.png",
    alt: "Fine line sacred hamsa tattoo",
    label: "Sacred Hamsa",
  },
  {
    src: "/floraltattoo.png",
    alt: "Delicate botanical floral tattoo",
    label: "Botanical Bloom",
  },
  {
    src: "/leaftattoo.png",
    alt: "Fine line delicate leaf tattoo",
    label: "Delicate Leaf",
  },
];

const faqs = [
  [
    "What is included in the $79 Dream State Experience?",
    "The Dream State Experience includes an eligible small tattoo, a reflective tarot reading, and a pre-recorded hypnotic activation designed to support intention, confidence, and connection with your chosen symbol.",
  ],
  [
    "Is the offer available for every tattoo size?",
    "No. The $79 offer is intended for eligible small tattoos. Size, detail, placement, age requirements, skin considerations, timing, and availability are reviewed before approval; larger or more detailed work may require a separate quote.",
  ],
  [
    "Can I bring my own tattoo idea?",
    "Yes. You are welcome to share references, symbols, words, placement ideas, and the meaning behind your tattoo so the design can be shaped around your vision.",
  ],
  [
    "Do you create custom spiritual symbols?",
    "Yes. Dream State Tattoos can create personalized spiritual, botanical, symbolic, and freehand-inspired designs while keeping the final artwork suitable for a small tattoo.",
  ],
  [
    "Where is Dream State Tattoos located?",
    "Dream State Tattoos is based in Prince Edward Island, Canada. Exact appointment details are provided after a booking is approved.",
  ],
  [
    "How do I prepare for my appointment?",
    "Personalized preparation and aftercare information will be provided directly once your booking is approved. Please share questions or relevant concerns in your request.",
  ],
  [
    "What happens after I submit a booking request?",
    "Your Google Form request is personally reviewed, including your idea, placement, approximate size, eligibility, and availability before any appointment is confirmed.",
  ],
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function scrollTo(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <button className="brand" onClick={() => scrollTo("home")}>
          DREAM STATE TATTOOS
        </button>
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          Menu
        </button>
        <nav
          id="site-nav"
          className={menuOpen ? "open" : ""}
          aria-label="Primary navigation"
        >
          {navItems.map(([label, id]) => (
            <button
              key={id}
              className={id === "book" ? "nav-book" : ""}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero section">
          <Atmosphere />
          <div className="hero-content reveal">
            <p className="eyebrow">Wear the symbol your soul remembers.</p>
            <h1>Dream State Tattoos</h1>
            <p className="hero-line">
              Meaningful tattoos. Intuitive artistry. A beautiful experience
              created just for you.
            </p>
            <div className="actions">
              <button
                onClick={() => scrollTo("book")}
                className="button primary"
              >
                Book Your Experience
              </button>
              <button
                onClick={() => scrollTo("portfolio")}
                className="button secondary"
              >
                View the Portfolio
              </button>
            </div>
          </div>
        </section>

        <section id="experience" className="section soft">
          <div className="container">
            <p className="eyebrow">The Dream State Experience</p>
            <h2>More Than a Tattoo</h2>
            <p className="intro">
              Dream State Tattoos combines meaningful tattoo artistry with
              intuition, intention, and personal symbolism, creating a calm
              experience around the story your design is here to hold.
            </p>
            <div className="cards three">
              {[
                [
                  "INTUITIVE DESIGN",
                  "A meaningful, personalized tattoo inspired by your vision, energy, story, or chosen symbol.",
                ],
                [
                  "TAROT INSIGHT",
                  "A reflective tarot reading to help explore the meaning and intention connected to your tattoo.",
                ],
                [
                  "HYPNOTIC ACTIVATION",
                  "A pre-recorded hypnotherapy-style activation created to support confidence, intention, and connection with your new tattoo.",
                ],
              ].map(([title, text]) => (
                <article className="glass-card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <aside className="offer">
              <span>THE DREAM STATE EXPERIENCE — $79</span>
              <p>
                Small tattoo • Tarot reading • Pre-recorded hypnotic activation
              </p>
              <small>
                Tattoo size, detail, placement, eligibility, age requirements,
                availability, and appointment details may affect final booking
                approval.
              </small>
            </aside>
          </div>
        </section>

        <section id="portfolio" className="section">
          <div className="container">
            <p className="eyebrow">Portfolio</p>
            <h2>Dreamed Into Form</h2>
            <p className="intro">
              Each piece is created as a personal symbol—not simply decoration.
            </p>
            <div className="portfolio-grid">
              {portfolio.map((item) => (
                <figure className="portfolio-card" key={item.src}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={720}
                    height={900}
                  />
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about soft">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">About the Artist</p>
              <h2>Meet Jessica</h2>
              <p>
                Jessica is a lifelong creative with more than 25 years of
                experience in artistry, beauty, visual design, and working
                closely with people. Her approach is intuitive, personal,
                gentle, and deeply focused on creating a comfortable experience.
              </p>
              <p>
                She specializes in meaningful small tattoos, spiritual symbols,
                botanical designs, and personalized freehand-inspired artwork.
              </p>
              <ul>
                <li>25+ years of creative experience</li>
                <li>Intuitive and personal approach</li>
                <li>Meaningful small-scale designs</li>
                <li>Calm, welcoming experience</li>
              </ul>
            </div>
            <div className="artist-card">
              <Image
                src="/jess-peace.png"
                alt="Jessica of Dream State Tattoos smiling peacefully"
                width={760}
                height={900}
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="eyebrow">How it Works</p>
            <h2>A Gentle Path From Vision to Ink</h2>
            <div className="steps">
              {[
                [
                  "1",
                  "SHARE YOUR VISION",
                  "Tell us about your symbol, idea, preferred placement, and the meaning behind it.",
                ],
                [
                  "2",
                  "CONFIRM YOUR APPOINTMENT",
                  "Your idea, tattoo size, placement, and appointment details are reviewed before confirmation.",
                ],
                [
                  "3",
                  "RECEIVE YOUR TATTOO",
                  "Arrive for a calm, personal tattoo experience created around your chosen design.",
                ],
                [
                  "4",
                  "CONTINUE THE EXPERIENCE",
                  "Receive your tarot reflection and pre-recorded activation as part of the Dream State Experience.",
                ],
              ].map(([n, t, d]) => (
                <article className="step" key={n}>
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section soft">
          <div className="container narrow">
            <p className="eyebrow">Questions</p>
            <h2>FAQ</h2>
            <div className="accordion">
              {faqs.map(([q, a], i) => (
                <div className="faq-item" key={q}>
                  <button
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {q}
                    <span>{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && <p>{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="section booking">
          <div className="container narrow booking-cta">
            <p className="eyebrow">Booking Request</p>
            <h2>Begin Your Dream State Experience</h2>
            <p className="intro">
              When you're ready, complete the booking request form below. Every
              request is personally reviewed before an appointment is confirmed.
            </p>
            <a
              className="button primary booking-button"
              href="https://forms.gle/8Czrgzfu1ifVXDSN9"
              target="_blank"
              rel="noopener noreferrer"
            >
              Complete Booking Request
            </a>
          </div>
        </section>
      </main>
      <footer>
        <div>
          <strong>DREAM STATE TATTOOS</strong>
          <p>Meaningful ink for the symbols your soul remembers.</p>
          <p>Prince Edward Island, Canada</p>
        </div>
        <nav>
          {navItems.map(([l, id]) => (
            <button key={id} onClick={() => scrollTo(id)}>
              {l}
            </button>
          ))}
        </nav>
        <small>
          © {new Date().getFullYear()} Dream State Tattoos. All rights reserved.
        </small>
      </footer>
    </>
  );
}

function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <Image
        className="cloud-bg"
        src="/cloud-background.jpg.png"
        alt=""
        fill
        priority
        sizes="100vw"
      />
      <Image
        className="floating-clouds"
        src="/floating-clouds.png"
        alt=""
        width={1200}
        height={500}
      />
      <Image
        className="sparkles"
        src="/sparkles.png"
        alt=""
        width={700}
        height={700}
      />
    </div>
  );
}
