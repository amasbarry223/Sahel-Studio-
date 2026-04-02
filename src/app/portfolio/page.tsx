import type { Metadata } from "next";
import Portfolio from "@/components/sahel/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Découvrez nos réalisations : films institutionnels, documentaires, identités visuelles et campagnes digitales pour nos clients au Mali et en Afrique de l'Ouest.",
};

export default function PortfolioPage() {
  return <Portfolio />;
}
