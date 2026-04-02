import type { Metadata } from "next";
import Services from "@/components/sahel/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Production audiovisuelle, identité visuelle, conseil en communication, communication digitale et création de contenu. Les domaines d'expertise de Sahel Studio.",
};

export default function ServicesPage() {
  return <Services />;
}
