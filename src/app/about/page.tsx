"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { FlipText } from "@/components/ui/flip-text";

const label = "mb-5 text-[10px] font-semibold leading-[1.6] tracking-[1.9px] text-[var(--portfolio-muted)]";

function Timeline({ items }: { items: { date: string; title: string; text: string }[] }) {
  return items.map((item) => (
    <div className="grid grid-cols-[160px_1fr] gap-[25px] border-b border-[var(--portfolio-line)] py-7 max-[799px]:grid-cols-1 max-[799px]:gap-2" key={item.title}>
      <span className="text-[12px] text-[var(--portfolio-purple)]">{item.date}</span>
      <div>
        <h3 className="mb-2.5 text-[17px] font-medium">{item.title}</h3>
        <p className="mb-0 text-[13px] leading-[1.8] text-[var(--portfolio-muted)]">{item.text}</p>
      </div>
    </div>
  ));
}

export default function AboutPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <div className="mx-auto shell py-[88px] max-[799px]:py-[58px]">
      <header data-reveal className="mb-[55px] max-w-[850px]">
        <p className={label}>{en ? "ABOUT / LANDRY RAKOTOARISON" : "À PROPOS / LANDRY RAKOTOARISON"}</p>
        <h1 className="mb-6 text-[clamp(42px,5.4vw,70px)] font-medium leading-[1.15] tracking-[-3px] max-[799px]:text-[42px]">
          <FlipText text={en ? "A curious engineer," : "Un ingénieur curieux,"} />
          <br />
          <em><FlipText text={en ? "concrete solutions." : "des solutions concrètes."} /></em>
        </h1>
      </header>
      <section className="grid grid-cols-[0.85fr_1.15fr] items-center gap-[70px] max-[1050px]:gap-[35px] max-[799px]:grid-cols-1">
        <div className="relative h-[430px] overflow-hidden rounded-[100px_100px_12px_12px] bg-[#e8dff2] dark:bg-[#2d2939] max-[799px]:h-[400px] max-[799px]:w-full max-[799px]:max-w-[420px]">
          <Image
            src="/assets/profil.png"
            alt="Portrait de Landry"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 40vw"
            className="object-contain object-bottom"
          />
        </div>
        <div>
          <p className={label}>{en ? "COMPUTER ENGINEER · FULL STACK DEVELOPER · MADAGASCAR" : "INGÉNIEUR EN INFORMATIQUE · DÉVELOPPEUR FULL STACK · MADAGASCAR"}</p>
          <h2>{en ? "Hello, I’m Landry" : "Bonjour, moi c’est Landry"}</h2>
          <p className="mt-5 text-[14px] leading-[1.9] text-[var(--portfolio-muted)]">
            {en
              ? "Computer engineer trained at the École Nationale d’Informatique (ENI), I build web and mobile applications end to end: interface, business logic, APIs and data. What drives me: understanding a need, simplifying journeys and delivering a solution that works in production."
              : "Ingénieur en informatique formé à l’École Nationale d’Informatique (ENI), je développe des applications web et mobiles de bout en bout : interface, logique métier, API et données. Ce qui m’anime : comprendre un besoin, simplifier les parcours et livrer une solution qui tient en production."}
          </p>
          <p className="mt-5 text-[14px] leading-[1.9] text-[var(--portfolio-muted)]">
            {en
              ? "As co-founder and lead developer of Plastikôo, I lead the full stack development of a web and mobile ecosystem dedicated to recycling plastic waste, a project awarded 1st place at the Orange Summer Challenge 2024. I’m now looking to join a product team as a Full Stack, Front-End React / Next.js or Mobile React Native developer."
              : "Cofondateur et lead développeur de Plastikôo, je mène le développement full stack d’un écosystème web et mobile dédié au recyclage des déchets plastiques, un projet récompensé par la 1re place de l’Orange Summer Challenge 2024. Je souhaite aujourd’hui rejoindre une équipe produit comme développeur Full Stack, Front-End React / Next.js ou Mobile React Native."}
          </p>
          <div className="mt-[30px] flex flex-wrap items-center gap-[23px]">
            <a
              href="/assets/files/RAKOTOARISON_LANDRY.pdf"
              download
              className="inline-flex min-h-12 items-center justify-center gap-3.5 rounded-[7px] bg-[var(--portfolio-purple)] px-[23px] py-3.5 text-[12px] font-medium text-white no-underline transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#5933b5]"
            >
              {en ? "Download my resume" : "Télécharger mon CV"} <ArrowDown size={16} />
            </a>
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2.5 text-[12px] font-medium hover:text-[var(--portfolio-purple)]">
              {en ? "Let’s talk about a role" : "Discutons d’un poste"} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="py-[88px] max-[799px]:py-[58px]">
        <p className={label}>{en ? "MY TECHNICAL FOUNDATION" : "MON SOCLE TECHNIQUE"}</p>
        <h2 className="mb-10">
          <FlipText text={en ? "A cross-functional" : "Une vision"} />{" "}
          <em><FlipText text={en ? "vision." : "transversale."} /></em>
        </h2>
        <div className="grid grid-cols-3 gap-x-5 gap-y-9 max-[799px]:grid-cols-2 max-[799px]:gap-x-[15px] max-[799px]:gap-y-[25px]">
          {[
            { title: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 / CSS3", "UI / UX"] },
            { title: "Mobile", items: ["React Native", "Expo", "Flutter"] },
            { title: en ? "Back-end & APIs" : "Back-end & API", items: ["Node.js", "Express", "Spring Boot", "REST", en ? "JWT authentication" : "Authentification JWT"] },
            { title: en ? "Databases" : "Bases de données", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Sequelize", "Hibernate"] },
            { title: en ? "DevOps & tools" : "DevOps & outils", items: ["Git", "GitHub", "GitLab", "Docker", "Jenkins", "CI/CD", "Grafana", "Figma", "Postman"] },
            { title: en ? "Systems, networks & method" : "Systèmes, réseaux & méthode", items: ["Linux", "Windows Server", "TCP/IP", "DNS / DHCP", "VPN", "Firewall", "Agile / Scrum"] },
          ].map((group) => (
            <div className="border-t border-[var(--portfolio-line)] pt-5" key={group.title}>
              <h3 className="text-base font-medium">{group.title}</h3>
              <div className="mt-[15px] flex flex-wrap gap-[7px]">
                {group.items.map((item) => (
                  <span className="rounded-[4px] bg-[#efedf0] px-[9px] py-[5px] text-[9px] text-[#625b6c] dark:bg-[#25252e] dark:text-[#c3bacf]" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <p className={label}>{en ? "PROFESSIONAL EXPERIENCE" : "EXPÉRIENCE PROFESSIONNELLE"}</p>
        <h2>
          <FlipText text={en ? "Learn. Build." : "Apprendre. Construire."} />{" "}
          <em><FlipText text={en ? "Grow." : "Évoluer."} /></em>
        </h2>
        <Timeline
          items={[
            {
              date: "Oct. 2024 – 2026",
              title: en ? "Co-founder & Lead Full Stack Developer · Plastikôo Madagascar" : "Cofondateur & Lead Développeur Full Stack · Plastikôo Madagascar",
              text: en ? "A web and mobile ecosystem for the circular economy: Next.js, React Native and an Express API." : "Un écosystème web et mobile au service de l’économie circulaire : Next.js, React Native et API Express.",
            },
            {
              date: en ? "Jul. – Oct. 2024" : "Juil. – oct. 2024",
              title: en ? "Front-End Web & Mobile Developer (intensive internship) · Orange Digital Center" : "Développeur Front-End Web & Mobile (stage intensif) · Orange Digital Center",
              text: en ? "Orange Summer Challenge with the Plastikôo project, which won 1st place." : "Orange Summer Challenge avec le projet Plastikôo, lauréat de la 1re place.",
            },
            {
              date: en ? "Jul. – Oct. 2023" : "Juil. – oct. 2023",
              title: en ? "Full Stack Developer (internship) · NY HAVANA – 67HA" : "Développeur Full Stack (stage) · NY HAVANA – 67HA",
              text: en ? "Management applications built with React, Express and MySQL." : "Applications de gestion avec React, Express et MySQL.",
            },
          ]}
        />
      </section>
      <section className="grid grid-cols-2 gap-16 pt-[88px] max-[799px]:grid-cols-1 max-[799px]:gap-12 max-[799px]:pt-[58px]">
        <div>
          <p className={label}>{en ? "EDUCATION" : "FORMATION"}</p>
          <h2><FlipText text={en ? "Engineering degree." : "Formation d’ingénieur."} /></h2>
          <Timeline
            items={[
              {
                date: en ? "2021 – today" : "2021 – aujourd’hui",
                title: en ? "Master’s degree in Computer Science · ENI" : "Master 2 en informatique · ENI",
                text: en ? "General Computer Science track: software engineering, system and network administration." : "Parcours Informatique Générale : ingénierie logicielle, administration systèmes et réseaux.",
              },
              {
                date: "2024",
                title: en ? "Professional Bachelor’s degree in Computer Science · ENI" : "Licence professionnelle en informatique · ENI",
                text: en ? "Thesis on a web and mobile platform for collecting and transforming plastic waste." : "Mémoire consacré à une plateforme web et mobile de collecte et de transformation des déchets plastiques.",
              },
            ]}
          />
        </div>
        <div>
          <p className={label}>{en ? "AWARDS" : "DISTINCTIONS"}</p>
          <h2><FlipText text={en ? "Recognised work." : "Un travail reconnu."} /></h2>
          <Timeline
            items={[
              { date: en ? "Jul. 2025" : "Juil. 2025", title: en ? "3rd place · POESAM 2025" : "3e place · POESAM 2025", text: en ? "Orange Social Venture Prize in Africa and the Middle East." : "Prix Orange de l’Entrepreneur Social en Afrique et au Moyen-Orient." },
              { date: "Oct. 2024", title: en ? "1st place · Orange Summer Challenge 2024" : "1re place · Orange Summer Challenge 2024", text: en ? "With the Plastikôo project." : "Avec le projet Plastikôo." },
              { date: "2024", title: "DevFest 2024", text: en ? "Participant." : "Participation." },
              { date: en ? "Mar. 2023" : "Mars 2023", title: en ? "Finalist · DevHunt 2nd edition" : "Finaliste · DevHunt 2e édition", text: en ? "Development competition." : "Compétition de développement." },
            ]}
          />
        </div>
      </section>
      <section className="pt-[88px] max-[799px]:pt-[58px]">
        <p className={label}>{en ? "LANGUAGES" : "LANGUES"}</p>
        <dl className="grid grid-cols-3 gap-5 max-[560px]:grid-cols-1">
          {[
            [en ? "Malagasy" : "Malgache", en ? "Native" : "Langue maternelle"],
            [en ? "French" : "Français", en ? "Advanced" : "Avancé"],
            [en ? "English" : "Anglais", en ? "Intermediate" : "Intermédiaire"],
          ].map(([lang, level]) => (
            <div className="border-t border-[var(--portfolio-line)] pt-5" key={lang}>
              <dt className="text-base font-medium">{lang}</dt>
              <dd className="mt-1 text-[13px] text-[var(--portfolio-muted)]">{level}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
