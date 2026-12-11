"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Smartphone,
  Layers,
  MapPin,
} from "lucide-react";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { ProjectSteps } from "@/components/sections/project-steps";
import { HeroPortrait } from "@/components/ui/hero-portrait";
import { PixelEdge } from "@/components/ui/pixel-edge";
import { SweepText } from "@/components/ui/sweep-text";
import { LocalTime } from "@/components/ui/local-time";
import { FlipText } from "@/components/ui/flip-text";
import { useLanguage } from "@/components/layout/language-provider";
export default function HomePage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <>
      <section className="mx-auto grid shell grid-cols-[1.08fr_1fr] items-center gap-16 py-20 max-[1050px]:gap-8 max-[799px]:grid-cols-1 max-[799px]:gap-10 max-[799px]:py-12">
        <div data-reveal className="max-w-[600px]">
          <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-[1.4px] text-[#696773]">
            {en ? "COMPUTER ENGINEER · FULL STACK JAVASCRIPT / TYPESCRIPT" : "INGÉNIEUR EN INFORMATIQUE · FULL STACK JAVASCRIPT / TYPESCRIPT"}
          </p>
          <h1 className="my-7 text-[clamp(52px,6.25vw,85px)] font-medium leading-[1.05] tracking-[-5px] max-[1050px]:tracking-[-3.5px] max-[799px]:text-[clamp(60px,12vw,85px)]">
            <FlipText text={en ? "Ideas," : "Des idées,"} />
            <br />
            <FlipText text={en ? "Code," : "Du code,"} />
            <br />
            <FlipText text={en ? "Impact." : "De l’impact."} />
          </h1>
          <p className="max-w-[470px] text-sm leading-[1.9] text-[var(--brand-ink-soft)] max-[799px]:max-w-[490px]">
            {en ? (
              <>I’m <strong className="text-[var(--brand-ink)]">Landry Rakotoarison</strong>, a computer engineer graduated from the ENI (École Nationale d’Informatique). I build reliable web and mobile applications with React, Next.js, React Native and Node.js. Co-founder and lead developer of Plastikôo, <strong className="text-[var(--brand-ink)]">1st place at the Orange Summer Challenge 2024</strong>.</>
            ) : (
              <>Moi, c’est <strong className="text-[var(--brand-ink)]">Landry Rakotoarison</strong>, ingénieur en informatique diplômé de l’ENI (École Nationale d’Informatique). Je conçois des applications web et mobiles fiables avec React, Next.js, React Native et Node.js. Cofondateur et lead développeur de Plastikôo, <strong className="text-[var(--brand-ink)]">1re place à l’Orange Summer Challenge 2024</strong>.</>
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 max-[560px]:gap-4">
            <a href="/assets/files/RAKOTOARISON_LANDRY.pdf" download className="btn-sheen inline-flex min-h-12 items-center justify-center gap-3.5 rounded-md bg-[var(--brand-accent)] px-6 py-3.5 text-xs font-medium text-white transition hover:-translate-y-0.5 hover:bg-[var(--brand-accent-deep)] dark:text-[#17141c]">
              {en ? "Download my resume" : "Télécharger mon CV"} <ArrowDown size={18} />
            </a>
            <Link href="#projects" className="arrow-link inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-ink-soft)] transition hover:text-[var(--brand-accent)]">
              {en ? "See my projects" : "Voir mes projets"} <ArrowUpRight size={16} />
            </Link>
            <Link href="/contact" className="arrow-link inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-ink-soft)] transition hover:text-[var(--brand-accent)]">
              {en ? "Contact me" : "Me contacter"} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-1.5 text-[9px] text-[#696773] max-[799px]:text-[10px]">
            <MapPin size={14} /> {en ? "Based in Madagascar" : "Basé à Madagascar"} <LocalTime /> <span>·</span> <span className="live-dot mx-1" aria-hidden="true" /> {en ? "Open to remote work" : "Ouvert au travail à distance"}
          </div>
        </div>
          
          <HeroPortrait />
      </section>
      <section aria-label={en ? "Key facts" : "En bref"} className="mx-auto shell pb-16 max-[799px]:pb-12">
        <p data-reveal className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
          <span className="live-dot" aria-hidden="true" />
          {en ? "Available for a role:" : "Disponible pour un poste :"}
          <span className="text-[var(--brand-ink-soft)]">
            {en ? "Full Stack developer · Front-End React / Next.js · Mobile React Native" : "Développeur Full Stack · Front-End React / Next.js · Mobile React Native"}
          </span>
        </p>
        <dl data-reveal className="facts grid grid-cols-4 max-[1050px]:grid-cols-2">
          {[
            { k: en ? "Engineer" : "Ingénieur", v: en ? "Computer science · ENI graduate" : "Informatique · diplômé de l’ENI" },
            { k: "Lead dev", v: en ? "Co-founder of Plastikôo" : "Cofondateur de Plastikôo" },
            { k: en ? "1st place" : "1re place", v: "Orange Summer Challenge 2024" },
            { k: en ? "3rd place" : "3e place", v: "POESAM 2025" },
          ].map((fact) => (
            <div key={fact.v} data-flip-host className="fact">
              <dt className="text-[clamp(26px,2.6vw,36px)] font-medium tracking-[-1.2px]">
                <FlipText text={fact.k} />
              </dt>
              <dd className="mt-2 text-xs text-[var(--brand-ink-soft)]">{fact.v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="border-y border-[var(--brand-line)] py-5">
        <div className="mx-auto flex shell items-center gap-8 max-[799px]:flex-col max-[799px]:gap-3">
          <span className="shrink-0 text-[10px] font-semibold tracking-[1.9px] text-[var(--brand-ink-soft)]">
            {en ? "MY TECH STACK" : "MA STACK TECHNIQUE"}
          </span>
          <div className="marquee">
            <ul className="sr-only">
              {skills.flatMap((group) => group.items).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="marquee-track" aria-hidden="true">
              {[0, 1].flatMap((copy) =>
                skills.flatMap((group) => group.items).map((item) => (
                  <strong key={`${copy}-${item}`}>{item}</strong>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
      <ProjectSteps projects={["robia", "plastikoo", "gestion-candidats", "petri-network"].map((slug) => projects.find((p) => p.slug === slug)!)} />
      <section className="night">
        <PixelEdge className="edge-top" />
        <div className="mx-auto shell py-[88px]">
          <div data-reveal className="mb-10 flex items-end justify-between gap-8 max-[799px]:items-start max-[799px]:flex-col">
            <div>
              <p className="mb-5 text-[10px] font-semibold tracking-[1.9px] text-[#b8b1c3]">02 / {en ? "WHAT I BRING TO A TEAM" : "CE QUE J’APPORTE À UNE ÉQUIPE"}</p>
              <h2 className="text-[clamp(28px,3.2vw,43px)] font-medium leading-tight tracking-[-1.8px] text-[#f0edf5]">
                <FlipText text={en ? "Think about the experience." : "Penser l’expérience."} />
                <br />
                <em><FlipText text={en ? "Build the solution." : "Construire la solution."} /></em>
              </h2>
            </div>
            <p className="max-w-[390px] text-sm leading-7 text-[#b8b1c3]">
              {en ? "From interface to database, I deliver complete features, in an Agile/Scrum team, with clean and maintainable code." : "De l’interface à la base de données, je livre des fonctionnalités complètes, en équipe Agile/Scrum, avec un code propre et maintenable."}
            </p>
          </div>
          <div data-reveal className="grid grid-cols-3 gap-5 max-[799px]:grid-cols-1">
            {[
              {
                icon: Code2,
                title: en ? "Web development" : "Développement web",
                text: en ? "Clear, responsive interfaces designed for every screen." : "Des interfaces claires, réactives et adaptées à chaque écran.",
                tags: "React / Next.js / TypeScript / Tailwind CSS",
              },
              {
                icon: Smartphone,
                title: en ? "Mobile applications" : "Applications mobiles",
                text: en ? "Fluid journeys designed for everyday use." : "Des parcours fluides, pensés pour les usages du quotidien.",
                tags: "React Native / Expo / Flutter",
              },
              {
                icon: Layers,
                title: en ? "Back-end & APIs" : "Back-end & API",
                text: en ? "Secure REST APIs and well-modelled SQL / NoSQL data." : "Des API REST sécurisées et des données SQL / NoSQL bien modélisées.",
                tags: "Node.js / Express / Spring Boot / PostgreSQL / MongoDB",
              },
            ].map(({ icon: Icon, title, text, tags }, i) => (
              <Link href="/services" data-cursor="card" className="group rounded-3xl border border-white/10 bg-[var(--brand-panel)] p-7 transition hover:-translate-y-1 hover:border-[#8e6acb] hover:shadow-[0_20px_60px_-20px_rgb(189_154_243_/_0.35)]" key={title}>
                <div className="flex items-center justify-between text-[#c4a6fa]">
                  <Icon size={25} />
                  <span className="text-[#b8a6ca]">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-lg font-medium text-[#f0edf5]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#b8b1c3]">{text}</p>
                <small className="mt-5 block text-[10px] font-medium tracking-wide text-[#b8a6ca]">{tags}</small>
                <ArrowUpRight className="mt-6 text-[#c4a6fa] transition group-hover:translate-x-1" size={20} />
              </Link>
            ))}
          </div>
        </div>
        <PixelEdge flip className="edge-bottom" />
      </section>
      <div className="spotlight">
      <section data-reveal className="mx-auto grid shell grid-cols-2 gap-16 py-[128px] max-[799px]:grid-cols-1 max-[799px]:gap-8">
        <div>
          <p className="mb-5 text-[10px] font-semibold tracking-[1.9px] text-[#696773]">03 / {en ? "BEHIND THE CODE" : "DERRIÈRE LE CODE"}</p>
          <h2 className="text-[clamp(28px,3.2vw,43px)] font-medium leading-tight tracking-[-1.8px]">
            <FlipText text={en ? "Engineer by training." : "Ingénieur de formation."} />
            <br />
            <em><FlipText text={en ? "Builder by passion." : "Bâtisseur par passion."} /></em>
          </h2>
        </div>
        <div>
          <SweepText
            className="text-[clamp(17px,1.45vw,21px)] leading-[1.65] tracking-[-0.2px] text-[var(--brand-ink)]"
            text={en ? "Computer engineer from the École Nationale d’Informatique, I co-founded Plastikôo, where I lead full stack development of the web and mobile platform. I’m looking to join a product team to build reliable, high-performing and well-designed applications." : "Ingénieur en informatique issu de l’École Nationale d’Informatique, j’ai cofondé Plastikôo, dont je mène le développement full stack web et mobile. Je souhaite rejoindre une équipe produit pour concevoir des applications fiables, performantes et bien pensées."}
          />
          <Link href="/about" className="arrow-link mr-6 mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#696773] transition hover:text-[#7046d5]">
            {en ? "Discover my journey" : "Découvrir mon parcours"} <ArrowUpRight size={17} />
          </Link>
          <a
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#696773] transition hover:text-[#7046d5]"
            href="/assets/files/RAKOTOARISON_LANDRY.pdf"
            download
          >
            {en ? "Download my resume" : "Télécharger mon CV"} <ArrowDown size={17} />
          </a>
        </div>
      </section>
      </div>
    </>
  );
}
