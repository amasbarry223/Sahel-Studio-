import type { Metadata } from "next";
import Pricing from "@/components/sahel/Pricing";
import Testimonials from "@/components/sahel/Testimonials";

export const metadata: Metadata = {
  title: "Tarification",
  description:
    "Tarifs transparents et adaptés à chaque besoin. Production audiovisuelle, identité visuelle, communication digitale — tous les prix en FCFA.",
};

export default function TarificationPage() {
  return (
    <>
      <Pricing />
      <Testimonials />
    </>
  );
}
