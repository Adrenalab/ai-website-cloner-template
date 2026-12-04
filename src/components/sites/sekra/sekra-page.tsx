"use client";

import { useParallax, useReveal } from "./hooks";
import { Cursor, ScrollProgress } from "./interactive";
import {
  Access,
  EyeReveal,
  Footer,
  Hero,
  Instinct,
  Journal,
  LongLine,
  Manifesto,
  Mark,
  Marquee,
  Nav,
  Origin,
  Platform,
  Products,
} from "./sections";

export function SekraPage() {
  useReveal();
  useParallax();
  return (
    <div className="sk-root">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <EyeReveal />
        <Products />
        <Instinct />
        <Platform />
        <Mark />
        <Origin />
        <Marquee />
        <LongLine />
        <Journal />
        <Access />
      </main>
      <Footer />
      <Cursor />
    </div>
  );
}
