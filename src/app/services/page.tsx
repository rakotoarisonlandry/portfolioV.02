"use client";

import Link from "next/link";
import {
  Code2,
  Smartphone,
  Database,
  Compass,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { StepsRail } from "@/components/ui/steps-rail";
import { FlipText } from "@/components/ui/flip-text";
const services = [
  {
    icon: Code2,
    title: "Interfaces & applications web",
    text: "Des interfaces claires, rapides et accessibles, du premier écran aux usages quotidiens.",
    items: [
      "Sites vitrines et applications React / Next.js",
      "Interfaces responsive et accessibles",
      "Dashboards et parcours métier",
    ],
  },
  {
    icon: Smartphone,
    title: "Applications mobiles",
    text: "Des applications pensées pour les petits écrans et les interactions tactiles, branchées sur les mêmes API que le web.",
    items: [
      "React Native et Expo",
      "Navigation et interactions mobiles",
      "Connexion aux API et gestion des états",
    ],
  },
  {
    icon: Database,
    title: "Développement full stack",
    text: "Relier les interfaces à une logique métier structurée et à des données bien modélisées.",
    items: [
      "API REST sécurisées : JWT, validation, gestion des erreurs",
      "Modélisation SQL et NoSQL",
      "Tests unitaires, d’intégration et de bout en bout",
    ],
  },
  {
    icon: Compass,
    title: "Évolution de produits",
    text: "Reprendre un existant, repérer les points de friction et améliorer l’expérience comme la maintenabilité.",
    items: [
      "Revue d’interface et de parcours",
      "Refonte de composants",
      "Amélioration de la maintenabilité",
    ],
  },
];
export default function ServicesPage() {
  const { language } = useLanguage();
  const en = language === "en";
  const localizedServices = en
    ? [
        {
          ...services[0],
          title: "Web interfaces & applications",
          text: "Clear, fast and accessible interfaces, from the first screen to everyday use.",
          items: [
            "React / Next.js websites and applications",
            "Responsive and accessible interfaces",
            "Dashboards and business journeys",
          ],
        },
        {
          ...services[1],
          title: "Mobile applications",
          text: "Apps designed for small screens and touch interactions, wired to the same APIs as the web.",
          items: [
            "React Native and Expo",
            "Mobile navigation and interactions",
            "API connections and state management",
          ],
        },
        {
          ...services[2],
          title: "Full stack development",
          text: "Connect interfaces to structured business logic and well-modelled data.",
          items: [
            "Secure REST APIs: JWT, validation, error handling",
            "SQL and NoSQL data modelling",
            "Unit, integration and end-to-end tests",
          ],
        },
        {
          ...services[3],
          title: "Product evolution",
          text: "Take over an existing product, spot friction points and improve both the experience and maintainability.",
          items: [
            "Interface and journey review",
            "Component redesign",
            "Improved maintainability",
          ],
        },
      ]
    : services;
  return (
    <div className="mx-auto shell py-[88px] max-[799px]:py-[58px]">
      <header data-reveal className="mb-[55px] max-w-[850px]">
        <p className="mb-5 text-[10px] font-semibold leading-[1.6] tracking-[1.9px] text-[var(--portfolio-muted)]">
          {en
            ? "EXPERTISE / WHAT I BRING TO YOUR TEAM"
            : "EXPERTISES / CE QUE J’APPORTE À VOTRE ÉQUIPE"}
        </p>
        <h1 className="mb-6 text-[clamp(42px,5.4vw,70px)] font-medium leading-[1.15] tracking-[-3px]">
          <FlipText text={en ? "Your product," : "Votre produit,"} />
          <br />
          <FlipText text={en ? "My" : "Mon"} />{" "}
          <em><FlipText text={en ? "know-how." : "savoir-faire."} /></em>
        </h1>
        <p className="max-w-[660px] text-[15px] leading-[1.9] text-[var(--portfolio-muted)] max-[799px]:text-[13px]">
          {en
            ? "What I take on in a product team: complete features, tested and maintainable, from the interface to the API."
            : "Ce que je prends en charge dans une équipe produit : des fonctionnalités complètes, testées et maintenables, de l’interface à l’API."}
        </p>
      </header>
      <div className="grid grid-cols-2 gap-6 max-[799px]:grid-cols-1">
        {localizedServices.map(({ icon: Icon, title, text, items }) => (
          <article
            data-cursor="card"
            className="rounded-[12px] border border-[var(--portfolio-line)] bg-[#f1eeef] p-[34px] transition-colors max-[799px]:p-[25px] dark:border-[#39323f] dark:bg-[#201b27]"
            key={title}
          >
            <Icon
              size={28}
              className="mb-6 text-[var(--portfolio-purple)] dark:text-[#c4a6fa]"
            />
            <h2 className="text-[26px] tracking-[-1px] dark:text-[#f0edf5]">
              {title}
            </h2>
            <p className="my-5 text-[13px] leading-[1.9] text-[var(--portfolio-muted)] dark:text-[#b8b1c3]">
              {text}
            </p>
            <ul className="grid list-none gap-[17px] p-0">
              {items.map((item) => (
                <li
                  className="flex items-start gap-3 text-[13px] leading-[1.7] dark:text-[#ded9e8]"
                  key={item}
                >
                  <Check
                    className="mt-[3px] shrink-0 text-[var(--portfolio-purple)] dark:text-[#c4a6fa]"
                    size={16}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <section className="py-[88px] max-[799px]:py-[58px]">
        <p className="mb-5 text-[10px] font-semibold leading-[1.6] tracking-[1.9px] text-[var(--portfolio-muted)]">
          {en ? "HOW I WORK IN A TEAM" : "MA FAÇON DE TRAVAILLER EN ÉQUIPE"}
        </p>
        <h2 className="text-[clamp(28px,3.2vw,43px)] font-medium tracking-[-1.8px]">
          <FlipText text={en ? "Move forward," : "Avancer,"} />{" "}
          <em><FlipText text={en ? "step by step." : "étape par étape."} /></em>
        </h2>
        <StepsRail
          steps={[
            {
              title: en ? "Understand" : "Comprendre",
              text: en
                ? "Clarify the need, users and priorities with the team."
                : "Clarifier le besoin, les utilisateurs et les priorités avec l’équipe.",
            },
            {
              title: en ? "Design" : "Concevoir",
              text: en
                ? "Break work into tasks, define journeys and architecture."
                : "Découper en tâches, définir les parcours et l’architecture.",
            },
            {
              title: en ? "Develop" : "Développer",
              text: en
                ? "Code, test, get reviewed and iterate in sprints."
                : "Coder, tester, faire relire et itérer en sprint.",
            },
            {
              title: en ? "Deliver" : "Livrer",
              text: en
                ? "Check, deploy and prepare what comes next."
                : "Vérifier, déployer et préparer la suite.",
            },
          ]}
        />
        <Link
          href="/contact"
          className="btn-sheen arrow-link inline-flex min-h-12 items-center justify-center gap-3.5 rounded-md bg-[var(--portfolio-purple)] px-6 py-3.5 text-xs font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#5933b5]"
        >
          {en ? "Let’s talk about a role" : "Discutons d’un poste"}{" "}
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}
