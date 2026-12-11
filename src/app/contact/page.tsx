"use client";

import { ContactForm } from "@/components/ui/contact-form";
import { ArrowDown, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FlipText } from "@/components/ui/flip-text";
import { useLanguage } from "@/components/layout/language-provider";
export default function ContactPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <div className="mx-auto shell py-[88px] max-[799px]:py-[58px]">
      <header data-reveal className="mb-[55px] max-w-[850px]">
        <p className="mb-5 text-[10px] font-semibold leading-[1.6] tracking-[1.9px] text-[var(--portfolio-muted)]">{en ? "CONTACT / RECRUITERS & TEAMS" : "CONTACT / RECRUTEURS & ÉQUIPES"}</p>
        <h1 className="mb-6 text-[clamp(42px,5.4vw,70px)] font-medium leading-[1.15] tracking-[-3px]">
          <FlipText text={en ? "It all starts with" : "Tout commence par"} />
          <br />
          <FlipText text={en ? "a" : "une"} />{" "}
          <em><FlipText text="conversation." /></em>
        </h1>
        <p className="max-w-[660px] text-[15px] leading-[1.9] text-[var(--portfolio-muted)] max-[799px]:text-[13px]">
          {en ? "A Full Stack, Front-End or Mobile role to fill? I’m available: write to me, call me or use the form." : "Un poste Full Stack, Front-End ou Mobile à pourvoir ? Je suis disponible : écrivez-moi, appelez-moi ou utilisez le formulaire."}
        </p>
      </header>
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-16 max-[799px]:grid-cols-1">
        <aside>
          <h2 className="text-[25px] font-medium tracking-[-1px]">{en ? "Let’s talk about the role." : "Parlons du poste."}</h2>
          <p className="my-[20px] mb-[35px] text-[13px] leading-[1.9] text-[var(--portfolio-muted)]">
            {en ? "A few words about the team, the role and the stack are a good starting point. My resume is available below." : "Quelques mots sur l’équipe, le poste et la stack suffisent pour commencer. Mon CV est disponible ci-dessous."}
          </p>
          <a className="flex items-center gap-[15px] border-b border-[var(--portfolio-line)] py-[22px] text-[12px]" href="mailto:landrybrigea@gmail.com">
            <Mail size={20} />
            <span className="flex-1 leading-[1.8]">
              <small className="mb-[5px] block text-[8px] tracking-[1.5px] text-[var(--portfolio-muted)]">EMAIL</small>landrybrigea@gmail.com
            </span>
            <ArrowUpRight size={17} />
          </a>
          <a className="flex items-center gap-[15px] border-b border-[var(--portfolio-line)] py-[22px] text-[12px]" href="tel:+261340508180">
            <Phone size={20} />
            <span className="flex-1 leading-[1.8]">
              <small className="mb-[5px] block text-[8px] tracking-[1.5px] text-[var(--portfolio-muted)]">{en ? "PHONE" : "TÉLÉPHONE"}</small>+261 34 05 081 80
            </span>
            <ArrowUpRight size={17} />
          </a>
          <div className="flex items-center gap-[15px] border-b border-[var(--portfolio-line)] py-[22px] text-[12px]">
            <MapPin size={20} />
            <span className="flex-1 leading-[1.8]">
              <small className="mb-[5px] block text-[8px] tracking-[1.5px] text-[var(--portfolio-muted)]">{en ? "LOCATION" : "LOCALISATION"}</small>Antananarivo, Madagascar
              <br />
              {en ? "Open to remote work" : "Ouvert au travail à distance"}
            </span>
          </div>
          <a
            href="/assets/files/RAKOTOARISON_LANDRY.pdf"
            download
            className="mr-6 mt-[25px] inline-flex min-h-11 items-center gap-2.5 text-[12px] font-medium hover:text-[var(--portfolio-purple)]"
          >
            {en ? "Download my resume" : "Télécharger mon CV"} <ArrowDown size={16} />
          </a>
          <a
            href="https://github.com/rakotoarisonlandry"
            target="_blank"
            rel="noreferrer"
            className="mt-[25px] inline-flex min-h-11 items-center gap-2.5 text-[12px] font-medium text-[var(--portfolio-muted)] hover:text-[var(--portfolio-purple)]"
          >
            {en ? "Find my code on GitHub" : "Retrouvez mon code sur GitHub"} <ArrowUpRight size={16} />
          </a>
        </aside>
        <div className="rounded-[12px] border border-[var(--portfolio-line)] bg-white p-[35px] dark:bg-[#1c1d23] max-[1050px]:p-6 max-[799px]:p-[23px_18px]">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
