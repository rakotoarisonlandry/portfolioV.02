"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { DotField } from "@/components/ui/dot-field";
import { PixelEdge } from "@/components/ui/pixel-edge";
import { useLanguage } from "./language-provider";
import { FlipText } from "@/components/ui/flip-text";
export function Footer() {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <footer className="footer-night relative bg-[#27252e] py-4 text-white dark:bg-[#111116]">
      <PixelEdge className="site-footer-edge" />
      <div className="mx-auto shell">
        <div className="flex items-end justify-between gap-8 py-16 max-[799px]:flex-col max-[799px]:items-start">
          <div>
            <p className="mb-5 text-[10px] font-semibold tracking-[1.9px] text-[var(--portfolio-muted)]">{english ? "A ROLE TO FILL?" : "UN POSTE À POURVOIR ?"}</p>
            <h2>
              <FlipText text={english ? "Let's build something" : "Construisons quelque chose"} />
              <br />
              <FlipText text={english ? "that makes a" : "qui fait la"} />{" "}
              <em><FlipText text={english ? "difference." : "différence."} /></em>
            </h2>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-white/30 px-5 text-xs font-medium text-white">
            {english ? "Let's talk about a role" : "Discutons d’un poste"} <ArrowUpRight size={18} />
          </Link>
        </div>
        <div
          className="h-[clamp(110px,20vw,260px)]"
          style={{ "--dot-color": "#bd9af3" } as CSSProperties}
        >
          <DotField text="landry." gap={4} dot={2.6} interactive state="form" />
        </div>
        <div className="flex items-center justify-between gap-6 border-t border-white/20 py-6 text-xs max-[799px]:flex-wrap">
          <Link href="/" className="wordmark">
            landry<span>.</span>
          </Link>
          <p>© {new Date().getFullYear()} Landry Rakotoarison</p>
          <div className="flex items-center gap-5">
            <a href="mailto:landrybrigea@gmail.com" className="arrow-link inline-flex items-center gap-1.5">
              {english ? "Email" : "Email"} <ArrowUpRight size={14} />
            </a>
            <a
              href="https://github.com/rakotoarisonlandry"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
