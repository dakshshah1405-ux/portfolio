"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import photo1 from "@/public/photo1.jpg";
import photo2 from "@/public/photo2.jpg";
import photo3 from "@/public/photo3.jpg";
import psu from "@/public/psu.png";
import { TechGrid, TechChip } from "./tech";
import {
  profile,
  overview,
  experience,
  projects,
  alsoBuilt,
  skills,
  education,
} from "@/lib/content";

type Accent = CSSProperties & { "--accent": string };
const tint = (c: string): Accent => ({ "--accent": c });

const TABS = [
  { id: "home", label: "Home", accent: "#4D94FF" },
  { id: "internships", label: "Internships & Roles", accent: "#4D94FF" },
  { id: "projects", label: "Projects", accent: "#4D94FF" },
  { id: "stack", label: "Stack", accent: "#7DD3FC" },
  { id: "education", label: "Education", accent: "#7DB8FF" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const PHOTOS = [
  { src: photo1, alt: "Daksh at a Penn State basketball game" },
  { src: photo2, alt: "Daksh with friends on a rooftop in Pittsburgh" },
  { src: photo3, alt: "Daksh with a friend in a residence hall" },
] as const;

function PhotoDeck() {
  const [front, setFront] = useState(0);
  const n = PHOTOS.length;

  return (
    <div className="deck-wrap" style={tint("#4D94FF")}>
      <div className="deck">
        {PHOTOS.map((p, i) => {
          const pos = (i - front + n) % n;
          return (
            <button
              key={p.src.src}
              type="button"
              className="deck-card"
              data-pos={pos}
              tabIndex={pos === 0 ? 0 : -1}
              aria-hidden={pos !== 0}
              aria-label={`${p.alt}. Show the next photo.`}
              onClick={() => setFront((f) => (f + 1) % n)}
            >
              <Image
                src={p.src}
                alt={p.alt}
                placeholder="blur"
                priority={i === 0}
                sizes="(min-width: 640px) 204px, 164px"
              />
            </button>
          );
        })}
      </div>
      <div className="deck-dots">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src.src}
            type="button"
            className="deck-dot"
            data-on={i === front}
            aria-label={p.alt}
            aria-current={i === front}
            onClick={() => setFront(i)}
          />
        ))}
      </div>
    </div>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((pt, i) => (
        <li
          key={i}
          className="relative pl-5 text-[15.5px] leading-[1.7] text-ink/85 before:absolute before:left-0 before:top-[0.7em] before:h-[3px] before:w-[3px] before:rounded-full before:bg-[var(--accent)]"
        >
          {pt}
        </li>
      ))}
    </ul>
  );
}

export default function Portfolio() {
  const [tab, setTab] = useState<TabId>("home");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <>
      {/* Tab bar, pinned at the top */}
      <div className="sticky top-0 z-20 border-b border-rule bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[46rem] flex-wrap items-center gap-x-6 gap-y-1 px-6 pt-4 sm:px-8">
          <button
            onClick={() => setTab("home")}
            className="mr-1 font-serif text-[1.05rem] leading-none text-ink transition-colors hover:text-[var(--accent)]"
            style={tint(active.accent)}
          >
            DS
            <span className="text-[var(--accent)]">.</span>
          </button>
          <nav className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11.5px] uppercase tracking-[0.14em]">
            {TABS.map((t) => (
              <button
                key={t.id}
                className="tab"
                data-on={tab === t.id}
                style={tint(t.accent)}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-[46rem] px-6 py-14 sm:px-8 sm:py-20">
        <div key={tab} className="panel" style={tint(active.accent)}>
          {tab === "home" && (
            <>
              <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
                <div className="min-w-0">
                  <h1 className="font-serif text-[3.25rem] leading-[0.95] sm:text-[4.5rem]">
                    Daksh
                    <br />
                    Shah
                    <span className="text-[var(--accent)]">.</span>
                  </h1>
                  <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-relaxed text-muted">
                    {profile.tagline}
                  </p>
                </div>

                <PhotoDeck />
              </div>

              <nav className="mt-8 flex flex-wrap gap-2.5">
                <a
                  className="pill font-mono"
                  href={profile.github}
                  style={tint("#4D94FF")}
                >
                  GitHub ↗
                </a>
                <a
                  className="pill font-mono"
                  href={profile.linkedin}
                  style={tint("#4D94FF")}
                >
                  LinkedIn ↗
                </a>
                <a
                  className="pill font-mono"
                  href={`mailto:${profile.email}`}
                  style={tint("#7DB8FF")}
                >
                  Email
                </a>
              </nav>

              <div className="mt-12 border-t border-rule pt-10">
                {overview.map((p, i) => (
                  <p
                    key={i}
                    className={`mb-5 text-[1.0625rem] leading-[1.78] ${
                      i === overview.length - 1
                        ? "font-serif text-[1.2rem] italic text-[var(--accent)]"
                        : ""
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <section
                className="reach mt-12 border-t border-rule pt-10"
                style={tint("#4D94FF")}
              >
                <h3 className="font-serif text-[1.75rem] leading-tight sm:text-[2rem]">
                  Reach out
                </h3>
                <p className="mt-3 max-w-[30rem] text-[15.5px] leading-[1.7] text-muted">
                  I&rsquo;m looking for a software engineering internship for
                  summer 2027, and I&rsquo;m always happy to talk about agents,
                  evaluation, or anything on this page.
                </p>
                <a
                  className="reach-mail mt-5 block font-serif text-[1.35rem] break-all sm:text-[1.6rem]"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email}
                </a>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    className="pill font-mono"
                    href={profile.github}
                    style={tint("#4D94FF")}
                  >
                    GitHub &#8599;
                  </a>
                  <a
                    className="pill font-mono"
                    href={profile.linkedin}
                    style={tint("#4D94FF")}
                  >
                    LinkedIn &#8599;
                  </a>
                </div>
              </section>
            </>
          )}

          {tab === "internships" &&
            experience.map((job) => (
              <article
                key={job.org}
                className="entry mb-10"
                style={tint(active.accent)}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-serif text-[1.55rem] leading-tight">
                    {job.role}
                  </h3>
                  <span className="font-mono text-[11.5px] text-faint">
                    {job.when}
                  </span>
                </div>
                <p className="mt-1 text-[14px] text-muted">
                  {job.org} · {job.where}
                </p>
                {job.site && (
                  <a className="pill mt-3 font-mono" href={job.site.href}>
                    {job.site.label} ↗
                  </a>
                )}
                <Bullets items={job.points} />
              </article>
            ))}

          {tab === "projects" && (
            <>
              {projects.map((proj) => (
                <article
                  key={proj.name}
                  className="entry mb-12"
                  style={tint(proj.accent)}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-serif text-[1.95rem] leading-tight text-[var(--accent)]">
                      {proj.name}
                    </h3>
                    <span className="font-mono text-[11.5px] text-faint">
                      {proj.when}
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif text-[1.0625rem] italic text-muted">
                    {proj.blurb}
                  </p>
                  {proj.award && (
                    <p className="mt-2 font-mono text-[11.5px] text-[var(--accent)]">
                      {proj.award}
                    </p>
                  )}
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {proj.links.map((l) => (
                      <a key={l.href} className="pill font-mono" href={l.href}>
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                  <Bullets items={proj.points} />
                  <div className="mt-4 flex flex-wrap gap-2">
                    {proj.stack.map((t) => (
                      <TechChip key={t.name} item={t} />
                    ))}
                  </div>
                </article>
              ))}

              <div className="mt-4 border-t border-rule pt-8">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  Also Built
                </h3>
                <div className="mt-6 space-y-7">
                  {alsoBuilt.map((item) => (
                    <div
                      key={item.name}
                      className="entry"
                      style={tint(item.accent)}
                    >
                      <h4 className="text-[15.5px] font-medium">{item.name}</h4>
                      <p className="mt-0.5 font-mono text-[11.5px] text-[var(--accent)]">
                        {item.stack}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-[1.7] text-muted">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-7 text-[14px] text-faint">
                  Repositories for these are going public as I clean them up.
                </p>
              </div>
            </>
          )}

          {tab === "stack" && (
            <>
              <p className="max-w-[40rem] text-[15.5px] leading-[1.75] text-muted">
                Languages and tools I&rsquo;ve actually shipped something with,
                grouped by what I reach for them to do.
              </p>
              <TechGrid groups={skills} />
            </>
          )}

          {tab === "education" && (
            <div className="sky" style={tint(active.accent)}>
              <div className="sky-clouds sky-clouds-a" aria-hidden="true" />
              <div className="sky-clouds sky-clouds-b" aria-hidden="true" />
              <article className="sky-body">
                <div className="flex items-start gap-5">
                  <div className="badge" title="Pennsylvania State University">
                    <Image
                      src={psu}
                      alt="Penn State"
                      sizes="52px"
                      priority={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-serif text-[1.55rem]">
                        {education.school}
                      </h3>
                      <span className="font-mono text-[11.5px] text-faint">
                        {education.when}
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] text-muted">
                      {education.degree} · {education.where}
                    </p>
                  </div>
                </div>
                <Bullets items={education.details} />
              </article>
            </div>
          )}
        </div>

        <footer className="mt-16 border-t border-rule pt-8 font-mono text-[11.5px] text-faint">
          <p>
            {profile.location} ·{" "}
            <a className="link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
        </footer>
      </main>
    </>
  );
}
