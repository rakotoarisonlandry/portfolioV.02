"use client";

import Image from "next/image";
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
import { PortfolioCard } from "@/components/ui/portfolio-card";
import { DotField } from "@/components/ui/dot-field";
import { PixelEdge } from "@/components/ui/pixel-edge";
import { SweepText } from "@/components/ui/sweep-text";
import { LocalTime } from "@/components/ui/local-time";
import { useLanguage } from "@/components/layout/language-provider";
export default function HomePage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <>
      <section className="mx-auto grid shell grid-cols-[1.08fr_1fr] items-center gap-16 py-20 max-[1050px]:gap-8 max-[799px]:grid-cols-1 max-[799px]:gap-10 max-[799px]:py-12">
        <div data-reveal className="max-w-[600px]">
          <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-[1.4px] text-[#696773]">
             {en ? "FULLSTACK DEVELOPER · WEB & MOBILE" : "DÉVELOPPEUR FULLSTACK · WEB & MOBILE"}
          </p>
          <h1 className="my-7 text-[clamp(52px,6.25vw,85px)] font-medium leading-[1.05] tracking-[-5px] max-[1050px]:tracking-[-3.5px] max-[799px]:text-[clamp(60px,12vw,85px)]">
            {en ? "Ideas," : "Des idées,"}
            <br />
            {en ? "Code," : "Du code,"}
            <br />
            <span>{en ? "Impact." : "De l’impact."}</span>
          </h1>
          <p className="max-w-[395px] text-sm leading-[1.9] text-[#696773] max-[799px]:max-w-[490px]">
            {en ? <>I’m <strong>Landry.</strong> I turn ideas into useful, intuitive and carefully crafted digital experiences.</> : <>Moi, c’est <strong>Landry.</strong> Je transforme des idées en expériences numériques utiles, intuitives et soignées.</>}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 max-[560px]:gap-4">
            <Link href="/work" className="btn-sheen arrow-link inline-flex min-h-12 items-center justify-center gap-3.5 rounded-md bg-[#7046d5] px-6 py-3.5 text-xs font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#5933b5]">
              {en ? "Explore my projects" : "Explorer mes projets"} <ArrowUpRight size={18} />
            </Link>
            <Link href="/about" className="arrow-link inline-flex items-center gap-2 text-xs font-medium text-[#696773] transition hover:text-[#7046d5]">
              {en ? "Get to know me" : "Faire connaissance"} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-1.5 text-[9px] text-[#696773] max-[799px]:text-[10px]">
            <MapPin size={14} /> {en ? "Based in Madagascar" : "Basé à Madagascar"} <LocalTime /> <span>·</span> <span className="live-dot mx-1" aria-hidden="true" /> {en ? "Open to remote collaborations" : "Ouvert aux collaborations à distance"}
          </div>
        </div>
          
          <div className="relative h-[clamp(440px,46vw,620px)] max-[1050px]:h-[clamp(400px,48vw,500px)] max-[799px]:h-[clamp(390px,82vw,540px)] max-[560px]:h-[min(125vw,470px)]">
            <div className="hero-halo" aria-hidden="true" />
            <Image
              src="/assets/profil.png"
              alt="Portrait de Landry Rakotoarison"
              fill
              priority
              sizes="(max-width: 799px) 90vw, 42vw"
              className="dots-fallback object-contain object-center p-0 transition-opacity"
            />
            <DotField
              src="/assets/profil.png"
              mode="halftone"
              gap={5}
              dot={5}
              interactive
              state="form"
              className="absolute inset-0"
            />
          </div>
      </section>
      <div className="border-y border-[var(--brand-line)] py-5">
        <div className="mx-auto flex shell items-center gap-8 max-[799px]:flex-col max-[799px]:gap-3">
          <span className="shrink-0 text-[10px] font-semibold tracking-[1.9px] text-[var(--brand-ink-soft)]">
            {en ? "TOOLS I USE DAILY" : "MES OUTILS AU QUOTIDIEN"}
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
      <section className="mx-auto shell py-[88px]" id="projects">
        <div data-reveal className="mb-10 flex items-end justify-between gap-8 max-[799px]:items-start max-[799px]:flex-col">
          <div>
            <p className="mb-5 text-[10px] font-semibold tracking-[1.9px] text-[#696773]">01 / {en ? "SELECTED PROJECTS" : "PROJETS SÉLECTIONNÉS"}</p>
            <h2 className="text-[clamp(28px,3.2vw,43px)] font-medium leading-tight tracking-[-1.8px]">
              {en ? <>Code comes <em className="animate-heartbeat">to life.</em></> : <>Le code prend <em className="animate-heartbeat">la vie.</em></>}
            </h2>
          </div>
          <Link href="/work" className="arrow-link inline-flex items-center gap-2 text-xs font-medium text-[#696773] transition hover:text-[#7046d5]">
            {en ? "All projects" : "Tous les projets"} <ArrowUpRight size={17} />
          </Link>
        </div>
        <div data-reveal className="grid grid-cols-2 gap-6 max-[799px]:grid-cols-1">
          {[projects[0], projects[1], projects[3], projects[4]].map(
            (project) => (
              <PortfolioCard key={project.slug} project={project} />
            ),
          )}
        </div>
      </section>
      <section className="night">
        <PixelEdge className="edge-top" />
        <div className="mx-auto shell py-[88px]">
          <div data-reveal className="mb-10 flex items-end justify-between gap-8 max-[799px]:items-start max-[799px]:flex-col">
            <div>
              <p className="mb-5 text-[10px] font-semibold tracking-[1.9px] text-[#b8b1c3]">02 / {en ? "WHAT I CAN BRING" : "CE QUE JE PEUX APPORTER"}</p>
              <h2 className="text-[clamp(28px,3.2vw,43px)] font-medium leading-tight tracking-[-1.8px] text-[#f0edf5]">
                {en ? "Think about the experience." : "Penser l’expérience."}
                <br />
                <em>{en ? "Build the solution." : "Construire la solution."}</em>
              </h2>
            </div>
            <p className="max-w-[390px] text-sm leading-7 text-[#b8b1c3]">
              {en ? "From interface to data, I connect technical details to users’ needs." : "De l’interface aux données, je relie les détails techniques aux besoins des utilisateurs."}
            </p>
          </div>
          <div data-reveal className="grid grid-cols-3 gap-5 max-[799px]:grid-cols-1">
            {[
              {
                icon: Code2,
                title: en ? "Web development" : "Développement web",
                text: en ? "Clear, responsive interfaces designed for every screen." : "Des interfaces claires, réactives et adaptées à chaque écran.",
                tags: "React / Next.js / TypeScript",
              },
              {
                icon: Smartphone,
                title: en ? "Mobile applications" : "Applications mobiles",
                text: en ? "Fluid journeys designed for everyday use." : "Des parcours fluides, pensés pour les usages du quotidien.",
                tags: "React Native / Expo",
              },
              {
                icon: Layers,
                title: en ? "Fullstack solutions" : "Solutions fullstack",
                text: en ? "Connect a polished experience to a solid technical foundation." : "Connecter une expérience soignée à une base technique solide.",
                tags: "Node.js / API REST / Bases de données",
              },
            ].map(({ icon: Icon, title, text, tags }, i) => (
              <Link href="/services" className="group rounded-3xl border border-white/10 bg-[var(--brand-panel)] p-7 transition hover:-translate-y-1 hover:border-[#8e6acb] hover:shadow-[0_20px_60px_-20px_rgb(189_154_243_/_0.35)]" key={title}>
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
            {en ? "Curious by nature." : "Curieux par nature."}
            <br />
            <em>{en ? "Developer by passion." : "Développeur par passion."}</em>
          </h2>
        </div>
        <div>
          <SweepText
            className="text-[clamp(17px,1.45vw,21px)] leading-[1.65] tracking-[-0.2px] text-[var(--brand-ink)]"
            text={en ? "I’m Landry Rakotoarison, a fullstack developer based in Madagascar. I create products where technology serves a concrete purpose, from recycling with Plastikôo to local SEO with our RobIA project." : "Je suis Landry Rakotoarison, développeur fullstack basé à Madagascar. J’aime créer des produits où la technique sert un usage concret, du recyclage avec Plastikôo au SEO local avec notre projet RobIA."}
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
