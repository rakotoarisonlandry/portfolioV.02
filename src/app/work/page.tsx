"use client";

import { ProjectGallery } from "@/components/sections/project-gallery";
import { useLanguage } from "@/components/layout/language-provider";
import { FlipText } from "@/components/ui/flip-text";
export default function WorkPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <div className="mx-auto shell py-[88px] max-[799px]:py-[58px]">
      <header data-reveal className="mb-[55px] max-w-[850px]">
        <p className="mb-5 text-[10px] font-semibold leading-[1.6] tracking-[1.9px] text-[var(--portfolio-muted)]">{en ? "THE PORTFOLIO / MY WORK" : "LE PORTFOLIO / MES RÉALISATIONS"}</p>
        <h1 className="mb-6 text-[clamp(42px,5.4vw,70px)] font-medium leading-[1.15] tracking-[-3px]">
          <FlipText text={en ? "Every project," : "Chaque projet,"} />
          <br />
          <FlipText text={en ? "a new" : "une nouvelle"} />{" "}
          <em><FlipText text="perspective." /></em>
        </h1>
        <p className="max-w-[660px] text-[15px] leading-[1.9] text-[var(--portfolio-muted)] max-[799px]:text-[13px]">
          {en ? "Products in production, full stack applications covered by tests and algorithmic simulations. Each project details its context, approach and stack, with links to the live site and the code." : "Des produits en production, des applications full stack couvertes par des tests et des simulations algorithmiques. Chaque projet détaille son contexte, son approche et sa stack, avec les liens vers le site et le code."}
        </p>
      </header>
      <ProjectGallery />
    </div>
  );
}
