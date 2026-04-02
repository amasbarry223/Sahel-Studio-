import type { Metadata } from "next";
import About from "@/components/sahel/About";
import Process from "@/components/sahel/Process";
import WhyChooseUs from "@/components/sahel/WhyChooseUs";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez l'histoire, les valeurs et l'expertise de Sahel Studio. Plus de 8 ans d'expérience en production audiovisuelle et communication à Bamako.",
};

export default function AProposPage() {
  return (
    <>
      <About />
      <Process />
      <WhyChooseUs />
    </>
  );
}
